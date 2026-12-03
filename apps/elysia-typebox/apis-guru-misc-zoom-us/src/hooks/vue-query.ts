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

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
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

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}', toValue(params)] as const
}

export function getAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAccountIdBillingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/billing', toValue(params)] as const
}

export function getAccountsAccountIdBillingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBillingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .billing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBilling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBillingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdBillingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .billing.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAccountsAccountIdBillingMutationKey() {
  return ['accounts', '/accounts/{accountId}/billing', 'PATCH'] as const
}

export function getPatchAccountsAccountIdBillingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdBillingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).billing.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdBilling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['billing']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdBillingMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAccountIdBillingInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/billing/invoices', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdBillingInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBillingInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .billing.invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBillingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBillingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdBillingInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .billing.invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0]
  >,
) {
  return [
    'accounts',
    '/accounts/{accountId}/billing/invoices/{invoiceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIdBillingInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .billing.invoices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBillingInvoicesInvoiceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .billing.invoices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdLockSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/lock_settings', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdLockSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdLockSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .lock_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdLockSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdLockSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdLockSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .lock_settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAccountsAccountIdLockSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/lock_settings', 'PATCH'] as const
}

export function getPatchAccountsAccountIdLockSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdLockSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .lock_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdLockSettingsMutationOptions<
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

export function getAccountsAccountIdManagedDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/managed_domains', toValue(params)] as const
}

export function getAccountsAccountIdManagedDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdManagedDomainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .managed_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdManagedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdManagedDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdManagedDomainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .managed_domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAccountsAccountIdOptionsMutationKey() {
  return ['accounts', '/accounts/{accountId}/options', 'PATCH'] as const
}

export function getPatchAccountsAccountIdOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).options.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['options']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdOptionsMutationOptions<TError, TOnMutateResult>(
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

export function getPutAccountsAccountIdOwnerMutationKey() {
  return ['accounts', '/accounts/{accountId}/owner', 'PUT'] as const
}

export function getPutAccountsAccountIdOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).owner.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdOwner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['owner']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdOwnerMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountsAccountIdPhoneSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/phone/settings', 'PATCH'] as const
}

export function getPatchAccountsAccountIdPhoneSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdPhoneSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .phone.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdPhoneSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['phone']['settings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['phone']['settings']['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdPhoneSettingsMutationOptions<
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

export function getPostAccountsAccountIdPhoneSetupMutationKey() {
  return ['accounts', '/accounts/{accountId}/phone/setup', 'POST'] as const
}

export function getPostAccountsAccountIdPhoneSetupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdPhoneSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).phone.setup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdPhoneSetup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['phone']['setup']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdPhoneSetupMutationOptions<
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

export function getPostAccountsAccountIdPhoneSipTrunkTrunksMutationKey() {
  return ['accounts', '/accounts/{accountId}/phone/sip_trunk/trunks', 'POST'] as const
}

export function getPostAccountsAccountIdPhoneSipTrunkTrunksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdPhoneSipTrunkTrunksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .phone.sip_trunk.trunks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdPhoneSipTrunkTrunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']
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
  const mutationDefaults = getPostAccountsAccountIdPhoneSipTrunkTrunksMutationOptions<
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

export function getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/phone/sip_trunk/trunks/{sipTrunkId}', 'PATCH'] as const
}

export function getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .phone.sip_trunk.trunks(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdMutationOptions<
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

export function getAccountsAccountIdPlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/plans', toValue(params)] as const
}

export function getAccountsAccountIdPlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdPlansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdPlansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdPlansMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans', 'POST'] as const
}

export function getPostAccountsAccountIdPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdPlansMutationOptions<TError, TOnMutateResult>(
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

export function getPutAccountsAccountIdPlansAddonsMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons', 'PUT'] as const
}

export function getPutAccountsAccountIdPlansAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdPlansAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).plans.addons.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdPlansAddonsMutationOptions<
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

export function getPostAccountsAccountIdPlansAddonsMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons', 'POST'] as const
}

export function getPostAccountsAccountIdPlansAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdPlansAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .plans.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdPlansAddonsMutationOptions<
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

export function getPatchAccountsAccountIdPlansAddonsStatusMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons/status', 'PATCH'] as const
}

export function getPatchAccountsAccountIdPlansAddonsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdPlansAddonsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .plans.addons.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdPlansAddonsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdPlansAddonsStatusMutationOptions<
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

export function getPutAccountsAccountIdPlansBaseMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/base', 'PUT'] as const
}

export function getPutAccountsAccountIdPlansBaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdPlansBaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).plans.base.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdPlansBase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['plans']['base']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdPlansBaseMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountsAccountIdPlansBaseStatusMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/base/status', 'PATCH'] as const
}

export function getPatchAccountsAccountIdPlansBaseStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdPlansBaseStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .plans.base.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdPlansBaseStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['plans']['base']['status']['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdPlansBaseStatusMutationOptions<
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

export function getAccountsAccountIdPlansUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/plans/usage', toValue(params)] as const
}

export function getAccountsAccountIdPlansUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdPlansUsageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .plans.usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdPlansUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdPlansUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdPlansUsageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .plans.usage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/recordings', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdRecordingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .recordings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/settings', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAccountsAccountIdSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/settings', 'PATCH'] as const
}

export function getPatchAccountsAccountIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdSettingsMutationOptions<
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

export function getPostAccountsAccountIdSettingsVirtualBackgroundsMutationKey() {
  return ['accounts', '/accounts/{accountId}/settings/virtual_backgrounds', 'POST'] as const
}

export function getPostAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']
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
  const mutationDefaults = getPostAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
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

export function getDeleteAccountsAccountIdSettingsVirtualBackgroundsMutationKey() {
  return ['accounts', '/accounts/{accountId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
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

export function getAccountsAccountIdSipTrunkCalloutCountriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/callout_countries', toValue(params)] as const
}

export function getAccountsAccountIdSipTrunkCalloutCountriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdSipTrunkCalloutCountriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.callout_countries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdSipTrunkCalloutCountries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdSipTrunkCalloutCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdSipTrunkCalloutCountriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .sip_trunk.callout_countries.get({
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

export function getPostAccountsAccountIdSipTrunkCalloutCountriesMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/callout_countries', 'POST'] as const
}

export function getPostAccountsAccountIdSipTrunkCalloutCountriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdSipTrunkCalloutCountriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.callout_countries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdSipTrunkCalloutCountries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']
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
  const mutationDefaults = getPostAccountsAccountIdSipTrunkCalloutCountriesMutationOptions<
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

export function getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/sip_trunk/callout_countries/{countryId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.callout_countries(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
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
    getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdMutationOptions<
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

export function getAccountsAccountIdSipTrunkInternalNumbersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/sip_trunk/internal_numbers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountsAccountIdSipTrunkInternalNumbersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdSipTrunkInternalNumbersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.internal_numbers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdSipTrunkInternalNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdSipTrunkInternalNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountIdSipTrunkInternalNumbersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .sip_trunk.internal_numbers.get({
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

export function getPostAccountsAccountIdSipTrunkInternalNumbersMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/internal_numbers', 'POST'] as const
}

export function getPostAccountsAccountIdSipTrunkInternalNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdSipTrunkInternalNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.internal_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdSipTrunkInternalNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']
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
  const mutationDefaults = getPostAccountsAccountIdSipTrunkInternalNumbersMutationOptions<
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

export function getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/sip_trunk/internal_numbers/{numberId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.internal_numbers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdMutationOptions<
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

export function getPostAccountsAccountIdSipTrunkNumbersMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/numbers', 'POST'] as const
}

export function getPostAccountsAccountIdSipTrunkNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdSipTrunkNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']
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
  const mutationDefaults = getPostAccountsAccountIdSipTrunkNumbersMutationOptions<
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

export function getDeleteAccountsAccountIdSipTrunkNumbersMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/numbers', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdSipTrunkNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdSipTrunkNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdSipTrunkNumbersMutationOptions<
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

export function getPatchAccountsAccountIdSipTrunkSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/settings', 'PATCH'] as const
}

export function getPatchAccountsAccountIdSipTrunkSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdSipTrunkSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdSipTrunkSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdSipTrunkSettingsMutationOptions<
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

export function getAccountsAccountIdSipTrunkTrunksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks', toValue(params)] as const
}

export function getAccountsAccountIdSipTrunkTrunksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdSipTrunkTrunksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.trunks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdSipTrunkTrunks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdSipTrunkTrunksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdSipTrunkTrunksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .sip_trunk.trunks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdSipTrunkTrunksMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks', 'POST'] as const
}

export function getPostAccountsAccountIdSipTrunkTrunksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdSipTrunkTrunksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.trunks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdSipTrunkTrunks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']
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
  const mutationDefaults = getPostAccountsAccountIdSipTrunkTrunksMutationOptions<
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

export function getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks/{trunkId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .sip_trunk.trunks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdSipTrunkTrunksTrunkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdMutationOptions<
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

export function getAccountsAccountIdTrustedDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/trusted_domains', toValue(params)] as const
}

export function getAccountsAccountIdTrustedDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdTrustedDomainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .trusted_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdTrustedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdTrustedDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdTrustedDomainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .trusted_domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdUsersUserIdAccountMutationKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}/account', 'PUT'] as const
}

export function getPutAccountsAccountIdUsersUserIdAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdUsersUserIdAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdUsersUserIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']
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
  const mutationDefaults = getPutAccountsAccountIdUsersUserIdAccountMutationOptions<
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

export function getApiDownloadBillingInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.download.billing.invoices>[0]>,
) {
  return ['api', '/api/download/billing/invoices/{invoiceId}', toValue(params)] as const
}

export function getApiDownloadBillingInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.download.billing.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDownloadBillingInvoicesInvoiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.download.billing
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDownloadBillingInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.download.billing.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDownloadBillingInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDownloadBillingInvoicesInvoiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.download.billing
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArchiveFilesQueryKey(options?: Parameters<typeof client.archive_files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive_files', '/archive_files', keyArgs] as const
}

export function getArchiveFilesQueryOptions(
  options?: Parameters<typeof client.archive_files.get>[0],
) {
  return {
    queryKey: getArchiveFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archive_files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchiveFiles<
  TData = Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive_files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
          ReturnType<typeof getArchiveFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive_files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchiveFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archive_files.get({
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

export function getChatChannelsChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
) {
  return ['chat', '/chat/channels/{channelId}', toValue(params)] as const
}

export function getChatChannelsChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getChatChannelsChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat
        .channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatChannelsChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChatChannelsChannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat
          .channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteChatChannelsChannelIdMutationKey() {
  return ['chat', '/chat/channels/{channelId}', 'DELETE'] as const
}

export function getDeleteChatChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.channels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.chat.channels>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChatChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchChatChannelsChannelIdMutationKey() {
  return ['chat', '/chat/channels/{channelId}', 'PATCH'] as const
}

export function getPatchChatChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chat.channels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.chat.channels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChatChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.channels(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.chat.channels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.chat.channels>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChatChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostChatChannelsChannelIdMembersMeMutationKey() {
  return ['chat', '/chat/channels/{channelId}/members/me', 'POST'] as const
}

export function getPostChatChannelsChannelIdMembersMeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[0]
      options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatChannelsChannelIdMembersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .channels(toValue(params))
        .members.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.chat.channels>['members']['me']['post']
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
  const mutationDefaults = getPostChatChannelsChannelIdMembersMeMutationOptions<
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

export function getDeleteChatChannelsChannelIdMembersMeMutationKey() {
  return ['chat', '/chat/channels/{channelId}/members/me', 'DELETE'] as const
}

export function getDeleteChatChannelsChannelIdMembersMeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatChannelsChannelIdMembersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .channels(toValue(params))
        .members.me.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.chat.channels>['members']['me']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.chat.channels>['members']['me']['delete']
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
  const mutationDefaults = getDeleteChatChannelsChannelIdMembersMeMutationOptions<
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

export function getDeleteChatChannelsChannelIdMembersMemberIdMutationKey() {
  return ['chat', '/chat/channels/{channelId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteChatChannelsChannelIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.channels>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatChannelsChannelIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .channels(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatChannelsChannelIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.channels>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']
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
  const mutationDefaults = getDeleteChatChannelsChannelIdMembersMemberIdMutationOptions<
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

export function getChatUsersMeContactsQueryKey(
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts', keyArgs] as const
}

export function getChatUsersMeContactsQueryOptions(
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0],
) {
  return {
    queryKey: getChatUsersMeContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.users.me.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersMeContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersMeContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.users.me.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatUsersMeContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.users.me.contacts.get({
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

export function getChatUsersMeContactsContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users.me.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts/{contactId}', toValue(params), keyArgs] as const
}

export function getChatUsersMeContactsContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users.me.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getChatUsersMeContactsContactIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.users.me
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersMeContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users.me.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersMeContactsContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChatUsersMeContactsContactIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.users.me
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatUsersUserIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/channels', toValue(params), keyArgs] as const
}

export function getChatUsersUserIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getChatUsersUserIdChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersUserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersUserIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChatUsersUserIdChannelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat
          .users(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChatUsersUserIdChannelsMutationKey() {
  return ['chat', '/chat/users/{userId}/channels', 'POST'] as const
}

export function getPostChatUsersUserIdChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUsersUserIdChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.users(toValue(params)).channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.chat.users>['channels']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatUsersUserIdChannelsMutationOptions<TError, TOnMutateResult>(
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

export function getChatUsersUserIdChannelsChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
) {
  return [
    'chat',
    '/chat/users/{userId}/channels/{channelId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getChatUsersUserIdChannelsChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChatUsersUserIdChannelsChannelIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersUserIdChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersUserIdChannelsChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChatUsersUserIdChannelsChannelIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat
          .users(toValue(params))
          .channels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteChatUsersUserIdChannelsChannelIdMutationKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', 'DELETE'] as const
}

export function getDeleteChatUsersUserIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatUsersUserIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']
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
  const mutationDefaults = getDeleteChatUsersUserIdChannelsChannelIdMutationOptions<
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

export function getPatchChatUsersUserIdChannelsChannelIdMutationKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', 'PATCH'] as const
}

export function getPatchChatUsersUserIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChatUsersUserIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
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
  const mutationDefaults = getPatchChatUsersUserIdChannelsChannelIdMutationOptions<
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

export function getChatUsersUserIdChannelsChannelIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'chat',
    '/chat/users/{userId}/channels/{channelId}/members',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChatUsersUserIdChannelsChannelIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getChatUsersUserIdChannelsChannelIdMembersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersUserIdChannelsChannelIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersUserIdChannelsChannelIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getChatUsersUserIdChannelsChannelIdMembersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat
          .users(toValue(params))
          .channels(toValue(params2))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChatUsersUserIdChannelsChannelIdMembersMutationKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}/members', 'POST'] as const
}

export function getPostChatUsersUserIdChannelsChannelIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUsersUserIdChannelsChannelIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatUsersUserIdChannelsChannelIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']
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
  const mutationDefaults = getPostChatUsersUserIdChannelsChannelIdMembersMutationOptions<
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

export function getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdMutationKey() {
  return ['chat', '/chat/users/{userId}/channels/{channelId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .channels(toValue(params2))
        .members(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdMutationOptions<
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

export function getChatUsersUserIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/messages', toValue(params), keyArgs] as const
}

export function getChatUsersUserIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getChatUsersUserIdMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChatUsersUserIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatUsersUserIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChatUsersUserIdMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat
          .users(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChatUsersUserIdMessagesMutationKey() {
  return ['chat', '/chat/users/{userId}/messages', 'POST'] as const
}

export function getPostChatUsersUserIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUsersUserIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.users(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatUsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.chat.users>['messages']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatUsersUserIdMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getPutChatUsersUserIdMessagesMessageIdMutationKey() {
  return ['chat', '/chat/users/{userId}/messages/{messageId}', 'PUT'] as const
}

export function getPutChatUsersUserIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChatUsersUserIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .messages(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']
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
  const mutationDefaults = getPutChatUsersUserIdMessagesMessageIdMutationOptions<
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

export function getDeleteChatUsersUserIdMessagesMessageIdMutationKey() {
  return ['chat', '/chat/users/{userId}/messages/{messageId}', 'DELETE'] as const
}

export function getDeleteChatUsersUserIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatUsersUserIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat
        .users(toValue(params))
        .messages(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chat.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chat.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']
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
  const mutationDefaults = getDeleteChatUsersUserIdMessagesMessageIdMutationOptions<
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

export function getContactsQueryKey(options: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions(options: Parameters<typeof client.contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.get({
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

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions(options?: Parameters<typeof client.groups.get>[0]) {
  return {
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.get({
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

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
) {
  return ['groups', '/groups/{groupId}', toValue(params)] as const
}

export function getGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'PATCH'] as const
}

export function getPatchGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsGroupIdLockSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/lock_settings', toValue(params), keyArgs] as const
}

export function getGroupsGroupIdLockSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsGroupIdLockSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .lock_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsGroupIdLockSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsGroupIdLockSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsGroupIdLockSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .lock_settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchGroupsGroupIdLockSettingsMutationKey() {
  return ['groups', '/groups/{groupId}/lock_settings', 'PATCH'] as const
}

export function getPatchGroupsGroupIdLockSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdLockSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(toValue(params))
        .lock_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsGroupIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupsGroupIdLockSettingsMutationOptions<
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

export function getGroupsGroupIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/members', toValue(params), keyArgs] as const
}

export function getGroupsGroupIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsGroupIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsGroupIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsGroupIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdMembersMutationKey() {
  return ['groups', '/groups/{groupId}/members', 'POST'] as const
}

export function getPostGroupsGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['members']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGroupsGroupIdMembersMemberIdMutationKey() {
  return ['groups', '/groups/{groupId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['members']>['delete']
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
  const mutationDefaults = getDeleteGroupsGroupIdMembersMemberIdMutationOptions<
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

export function getPatchGroupsGroupIdMembersMemberIdMutationKey() {
  return ['groups', '/groups/{groupId}/members/{memberId}', 'PATCH'] as const
}

export function getPatchGroupsGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(toValue(params))
        .members(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.groups>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['members']>['patch']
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
  const mutationDefaults = getPatchGroupsGroupIdMembersMemberIdMutationOptions<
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

export function getGroupsGroupIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/settings', toValue(params), keyArgs] as const
}

export function getGroupsGroupIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsGroupIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsGroupIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsGroupIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsGroupIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchGroupsGroupIdSettingsMutationKey() {
  return ['groups', '/groups/{groupId}/settings', 'PATCH'] as const
}

export function getPatchGroupsGroupIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupsGroupIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupsGroupIdSettingsVirtualBackgroundsMutationKey() {
  return ['groups', '/groups/{groupId}/settings/virtual_backgrounds', 'POST'] as const
}

export function getPostGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(toValue(params))
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']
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
  const mutationDefaults = getPostGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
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

export function getDeleteGroupsGroupIdSettingsVirtualBackgroundsMutationKey() {
  return ['groups', '/groups/{groupId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(toValue(params))
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']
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
  const mutationDefaults = getDeleteGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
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

export function getH323DevicesQueryKey(options?: Parameters<typeof client.h323.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['h323', '/h323/devices', keyArgs] as const
}

export function getH323DevicesQueryOptions(
  options?: Parameters<typeof client.h323.devices.get>[0],
) {
  return {
    queryKey: getH323DevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.h323.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useH323Devices<
  TData = Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getH323DevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.h323.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getH323DevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.h323.devices.get({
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

export function getPostH323DevicesMutationKey() {
  return ['h323', '/h323/devices', 'POST'] as const
}

export function getPostH323DevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.h323.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.h323.devices.post>[0]
      options?: Parameters<typeof client.h323.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostH323DevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.h323.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostH323Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.h323.devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.h323.devices.post>[0]
            options?: Parameters<typeof client.h323.devices.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostH323DevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteH323DevicesDeviceIdMutationKey() {
  return ['h323', '/h323/devices/{deviceId}', 'DELETE'] as const
}

export function getDeleteH323DevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.h323.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteH323DevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.h323.devices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.h323.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.h323.devices>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteH323DevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchH323DevicesDeviceIdMutationKey() {
  return ['h323', '/h323/devices/{deviceId}', 'PATCH'] as const
}

export function getPatchH323DevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.h323.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.h323.devices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.h323.devices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchH323DevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.h323.devices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.h323.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.h323.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.h323.devices>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchH323DevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostImChatMessagesMutationKey() {
  return ['im', '/im/chat/messages', 'POST'] as const
}

export function getPostImChatMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.im.chat.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.im.chat.messages.post>[0]
      options?: Parameters<typeof client.im.chat.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.chat.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.im.chat.messages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.im.chat.messages.post>[0]
            options?: Parameters<typeof client.im.chat.messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImChatMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutImChatMessagesMessageIdMutationKey() {
  return ['im', '/im/chat/messages/{message_id}', 'PUT'] as const
}

export function getPutImChatMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.im.chat.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImChatMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.chat.messages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.chat.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.im.chat.messages>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImChatMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteImChatMessagesMessageIdMutationKey() {
  return ['im', '/im/chat/messages/{message_id}', 'DELETE'] as const
}

export function getDeleteImChatMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.im.chat.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImChatMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.chat.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.chat.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.im.chat.messages>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteImChatMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getImChatSessionsQueryKey(
  options: Parameters<typeof client.im.chat.sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions', keyArgs] as const
}

export function getImChatSessionsQueryOptions(
  options: Parameters<typeof client.im.chat.sessions.get>[0],
) {
  return {
    queryKey: getImChatSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im.chat.sessions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImChatSessions<
  TData = Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.sessions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getImChatSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.im.chat.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImChatSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im.chat.sessions.get({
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

export function getImChatSessionsSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.im.chat.sessions>[0]>,
  options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions/{sessionId}', toValue(params), keyArgs] as const
}

export function getImChatSessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.im.chat.sessions>[0]>,
  options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getImChatSessionsSessionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im.chat
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImChatSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.chat.sessions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImChatSessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImChatSessionsSessionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im.chat
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImGroupsQueryKey() {
  return ['im', '/im/groups'] as const
}

export function getImGroupsQueryOptions(options?: Parameters<typeof client.im.groups.get>[0]) {
  return {
    queryKey: getImGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImGroups<
  TData = Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getImGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.im.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im.groups.get({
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

export function getPostImGroupsMutationKey() {
  return ['im', '/im/groups', 'POST'] as const
}

export function getPostImGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.im.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.im.groups.post>[0]
      options?: Parameters<typeof client.im.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.im.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.im.groups.post>[0]
            options?: Parameters<typeof client.im.groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
) {
  return ['im', '/im/groups/{groupId}', toValue(params)] as const
}

export function getImGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getImGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteImGroupsGroupIdMutationKey() {
  return ['im', '/im/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteImGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.im.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.im.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.im.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteImGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchImGroupsGroupIdMutationKey() {
  return ['im', '/im/groups/{groupId}', 'PATCH'] as const
}

export function getPatchImGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.im.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.im.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchImGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.im.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchImGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImGroupsGroupIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/groups/{groupId}/members', toValue(params), keyArgs] as const
}

export function getImGroupsGroupIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getImGroupsGroupIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im
        .groups(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImGroupsGroupIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImGroupsGroupIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im
          .groups(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImGroupsGroupIdMembersMutationKey() {
  return ['im', '/im/groups/{groupId}/members', 'POST'] as const
}

export function getPostImGroupsGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImGroupsGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.groups(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.im.groups>['members']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImGroupsGroupIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteImGroupsGroupIdMembersMemberIdMutationKey() {
  return ['im', '/im/groups/{groupId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteImGroupsGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.im.groups>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImGroupsGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im
        .groups(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.im.groups>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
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
  const mutationDefaults = getDeleteImGroupsGroupIdMembersMemberIdMutationOptions<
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

export function getPostImUsersMeChatMessagesMutationKey() {
  return ['im', '/im/users/me/chat/messages', 'POST'] as const
}

export function getPostImUsersMeChatMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.im.users.me.chat.messages.post>[0]
      options?: Parameters<typeof client.im.users.me.chat.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImUsersMeChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.im.users.me.chat.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImUsersMeChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.im.users.me.chat.messages.post>[0]
            options?: Parameters<typeof client.im.users.me.chat.messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImUsersMeChatMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImUsersUserIdChatMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.im.users>[0]>,
  options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/users/{userId}/chat/messages', toValue(params), keyArgs] as const
}

export function getImUsersUserIdChatMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.im.users>[0]>,
  options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getImUsersUserIdChatMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.im
        .users(toValue(params))
        .chat.messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImUsersUserIdChatMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.im.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImUsersUserIdChatMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImUsersUserIdChatMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.im
          .users(toValue(params))
          .chat.messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchLiveMeetingsMeetingIdEventsMutationKey() {
  return ['live_meetings', '/live_meetings/{meetingId}/events', 'PATCH'] as const
}

export function getPatchLiveMeetingsMeetingIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.live_meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLiveMeetingsMeetingIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .live_meetings(toValue(params))
        .events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLiveMeetingsMeetingIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.live_meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.live_meetings>['events']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLiveMeetingsMeetingIdEventsMutationOptions<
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

export function getMeetingsMeetingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}', toValue(params), keyArgs] as const
}

export function getMeetingsMeetingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMeetingsMeetingIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeetingsMeetingIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMeetingsMeetingIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMeetingsMeetingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdBatchPollsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/batch_polls', 'POST'] as const
}

export function getPostMeetingsMeetingIdBatchPollsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdBatchPollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).batch_polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdBatchPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['batch_polls']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdBatchPollsMutationOptions<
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

export function getMeetingsMeetingIdInvitationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return ['meetings', '/meetings/{meetingId}/invitation', toValue(params)] as const
}

export function getMeetingsMeetingIdInvitationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdInvitationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .invitation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdInvitation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdInvitationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdInvitationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .invitation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMeetingsMeetingIdLivestreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return ['meetings', '/meetings/{meetingId}/livestream', toValue(params)] as const
}

export function getMeetingsMeetingIdLivestreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdLivestreamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .livestream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdLivestream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdLivestreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdLivestreamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .livestream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchMeetingsMeetingIdLivestreamMutationKey() {
  return ['meetings', '/meetings/{meetingId}/livestream', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdLivestreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdLivestreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).livestream.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMeetingsMeetingIdLivestream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['livestream']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMeetingsMeetingIdLivestreamMutationOptions<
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

export function getPatchMeetingsMeetingIdLivestreamStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/livestream/status', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdLivestreamStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdLivestreamStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .livestream.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMeetingsMeetingIdLivestreamStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['livestream']['status']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['livestream']['status']['patch']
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
  const mutationDefaults = getPatchMeetingsMeetingIdLivestreamStatusMutationOptions<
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

export function getMeetingsMeetingIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return ['meetings', '/meetings/{meetingId}/polls', toValue(params)] as const
}

export function getMeetingsMeetingIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdPollsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/polls', 'POST'] as const
}

export function getPostMeetingsMeetingIdPollsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdPollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['polls']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdPollsMutationOptions<TError, TOnMutateResult>(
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

export function getMeetingsMeetingIdPollsPollIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
) {
  return [
    'meetings',
    '/meetings/{meetingId}/polls/{pollId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMeetingsMeetingIdPollsPollIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdPollsPollIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .polls(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdPollsPollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdPollsPollIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdPollsPollIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .polls(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMeetingsMeetingIdPollsPollIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', 'PUT'] as const
}

export function getPutMeetingsMeetingIdPollsPollIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdPollsPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .polls(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMeetingsMeetingIdPollsPollIdMutationOptions<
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

export function getDeleteMeetingsMeetingIdPollsPollIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdPollsPollIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdPollsPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .polls(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['polls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']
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
  const mutationDefaults = getDeleteMeetingsMeetingIdPollsPollIdMutationOptions<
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

export function getMeetingsMeetingIdRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/recordings', toValue(params), keyArgs] as const
}

export function getMeetingsMeetingIdRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdRecordingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .recordings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMeetingsMeetingIdRecordingsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdRecordingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdRecordingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['recordings']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeetingsMeetingIdRecordingsMutationOptions<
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

export function getMeetingsMeetingIdRecordingsRegistrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'meetings',
    '/meetings/{meetingId}/recordings/registrants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMeetingsMeetingIdRecordingsRegistrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRecordingsRegistrantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRecordingsRegistrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMeetingsMeetingIdRecordingsRegistrantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .recordings.registrants.get({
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

export function getPostMeetingsMeetingIdRecordingsRegistrantsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants', 'POST'] as const
}

export function getPostMeetingsMeetingIdRecordingsRegistrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.meetings>['recordings']['registrants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdRecordingsRegistrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdRecordingsRegistrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['post']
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
  const mutationDefaults = getPostMeetingsMeetingIdRecordingsRegistrantsMutationOptions<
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

export function getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return [
    'meetings',
    '/meetings/{meetingId}/recordings/registrants/questions',
    toValue(params),
  ] as const
}

export function getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRecordingsRegistrantsQuestions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .recordings.registrants.questions.get({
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

export function getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/questions', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.meetings
                >['recordings']['registrants']['questions']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['patch']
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
  const mutationDefaults = getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsMutationOptions<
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

export function getPutMeetingsMeetingIdRecordingsRegistrantsStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdRecordingsRegistrantsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdRecordingsRegistrantsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdRecordingsRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']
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
  const mutationDefaults = getPutMeetingsMeetingIdRecordingsRegistrantsStatusMutationOptions<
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

export function getMeetingsMeetingIdRecordingsSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return ['meetings', '/meetings/{meetingId}/recordings/settings', toValue(params)] as const
}

export function getMeetingsMeetingIdRecordingsSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRecordingsSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRecordingsSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRecordingsSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdRecordingsSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .recordings.settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchMeetingsMeetingIdRecordingsSettingsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/settings', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdRecordingsSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdRecordingsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMeetingsMeetingIdRecordingsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.meetings>['recordings']['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['settings']['patch']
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
  const mutationDefaults = getPatchMeetingsMeetingIdRecordingsSettingsMutationOptions<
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

export function getPutMeetingsMeetingIdRecordingsStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdRecordingsStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdRecordingsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdRecordingsStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['recordings']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['recordings']['status']['put']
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
  const mutationDefaults = getPutMeetingsMeetingIdRecordingsStatusMutationOptions<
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

export function getDeleteMeetingsMeetingIdRecordingsRecordingIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/{recordingId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdRecordingsRecordingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['recordings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdRecordingsRecordingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingIdRecordingsRecordingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['recordings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']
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
  const mutationDefaults = getDeleteMeetingsMeetingIdRecordingsRecordingIdMutationOptions<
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

export function getPutMeetingsMeetingIdRecordingsRecordingIdStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/{recordingId}/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdRecordingsRecordingIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['recordings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdRecordingsRecordingIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .recordings(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdRecordingsRecordingIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['recordings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']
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
  const mutationDefaults = getPutMeetingsMeetingIdRecordingsRecordingIdStatusMutationOptions<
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

export function getMeetingsMeetingIdRegistrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/registrants', toValue(params), keyArgs] as const
}

export function getMeetingsMeetingIdRegistrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRegistrantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRegistrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRegistrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdRegistrantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .registrants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdRegistrantsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/registrants', 'POST'] as const
}

export function getPostMeetingsMeetingIdRegistrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdRegistrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['registrants']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdRegistrantsMutationOptions<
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

export function getMeetingsMeetingIdRegistrantsQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
) {
  return ['meetings', '/meetings/{meetingId}/registrants/questions', toValue(params)] as const
}

export function getMeetingsMeetingIdRegistrantsQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeetingsMeetingIdRegistrantsQuestionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMeetingsMeetingIdRegistrantsQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMeetingsMeetingIdRegistrantsQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeetingsMeetingIdRegistrantsQuestionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .meetings(toValue(params))
          .registrants.questions.get({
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

export function getPatchMeetingsMeetingIdRegistrantsQuestionsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/questions', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdRegistrantsQuestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.meetings>['registrants']['questions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMeetingsMeetingIdRegistrantsQuestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMeetingsMeetingIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.meetings>['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['registrants']['questions']['patch']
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
  const mutationDefaults = getPatchMeetingsMeetingIdRegistrantsQuestionsMutationOptions<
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

export function getPutMeetingsMeetingIdRegistrantsStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdRegistrantsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdRegistrantsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['registrants']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.meetings>['registrants']['status']['put']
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
  const mutationDefaults = getPutMeetingsMeetingIdRegistrantsStatusMutationOptions<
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

export function getDeleteMeetingsMeetingIdRegistrantsRegistrantIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}/registrants/{registrantId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdRegistrantsRegistrantIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['registrants']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdRegistrantsRegistrantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(toValue(params))
        .registrants(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.meetings>['registrants']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']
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
  const mutationDefaults = getDeleteMeetingsMeetingIdRegistrantsRegistrantIdMutationOptions<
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

export function getPutMeetingsMeetingIdStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeetingsMeetingIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeetingsMeetingIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.meetings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.meetings>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['status']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMeetingsMeetingIdStatusMutationOptions<TError, TOnMutateResult>(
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

export function getMetricsClientFeedbackQueryKey(
  options: Parameters<typeof client.metrics.client.feedback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback', keyArgs] as const
}

export function getMetricsClientFeedbackQueryOptions(
  options: Parameters<typeof client.metrics.client.feedback.get>[0],
) {
  return {
    queryKey: getMetricsClientFeedbackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.client.feedback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsClientFeedback<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.client.feedback.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsClientFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.client.feedback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsClientFeedbackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.client.feedback.get({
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

export function getMetricsClientFeedbackFeedbackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.client.feedback>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback/{feedbackId}', toValue(params), keyArgs] as const
}

export function getMetricsClientFeedbackFeedbackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.client.feedback>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsClientFeedbackFeedbackIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.client
        .feedback(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsClientFeedbackFeedbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.client.feedback>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsClientFeedbackFeedbackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetricsClientFeedbackFeedbackIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.client
          .feedback(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsClientSatisfactionQueryKey(
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/satisfaction', keyArgs] as const
}

export function getMetricsClientSatisfactionQueryOptions(
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0],
) {
  return {
    queryKey: getMetricsClientSatisfactionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.client.satisfaction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsClientSatisfaction<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsClientSatisfactionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.client.satisfaction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsClientSatisfactionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.client.satisfaction.get({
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

export function getMetricsCrcQueryKey(options: Parameters<typeof client.metrics.crc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/crc', keyArgs] as const
}

export function getMetricsCrcQueryOptions(options: Parameters<typeof client.metrics.crc.get>[0]) {
  return {
    queryKey: getMetricsCrcQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.crc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsCrc<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.crc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsCrcQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.crc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsCrcQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.crc.get({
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

export function getMetricsImQueryKey(options: Parameters<typeof client.metrics.im.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/im', keyArgs] as const
}

export function getMetricsImQueryOptions(options: Parameters<typeof client.metrics.im.get>[0]) {
  return {
    queryKey: getMetricsImQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.im.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsIm<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.im.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsImQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.im.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsImQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.im.get({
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

export function getMetricsIssuesZoomroomsQueryKey(
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms', keyArgs] as const
}

export function getMetricsIssuesZoomroomsQueryOptions(
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0],
) {
  return {
    queryKey: getMetricsIssuesZoomroomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.issues.zoomrooms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsIssuesZoomrooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsIssuesZoomroomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsIssuesZoomroomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.issues.zoomrooms.get({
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

export function getMetricsIssuesZoomroomsZoomroomIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.issues.zoomrooms>[0]>,
  options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms/{zoomroomId}', toValue(params), keyArgs] as const
}

export function getMetricsIssuesZoomroomsZoomroomIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.issues.zoomrooms>[0]>,
  options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsIssuesZoomroomsZoomroomIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.issues
        .zoomrooms(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsIssuesZoomroomsZoomroomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.issues.zoomrooms>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsIssuesZoomroomsZoomroomIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetricsIssuesZoomroomsZoomroomIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.issues
          .zoomrooms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsMeetingsQueryKey(
  options: Parameters<typeof client.metrics.meetings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings', keyArgs] as const
}

export function getMetricsMeetingsQueryOptions(
  options: Parameters<typeof client.metrics.meetings.get>[0],
) {
  return {
    queryKey: getMetricsMeetingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.meetings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetings<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.meetings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsMeetingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.meetings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsMeetingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.meetings.get({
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

export function getMetricsMeetingsMeetingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}', toValue(params), keyArgs] as const
}

export function getMetricsMeetingsMeetingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsMeetingsMeetingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetricsMeetingsMeetingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsMeetingsMeetingIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsMeetingsMeetingIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsMeetingsMeetingIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsMeetingsMeetingIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsMeetingsMeetingIdParticipantsQosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/qos',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsMeetingsMeetingIdParticipantsQosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsMeetingsMeetingIdParticipantsQosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .participants.qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingIdParticipantsQos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsMeetingsMeetingIdParticipantsQosQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .participants.qos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/satisfaction',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .participants.satisfaction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingIdParticipantsSatisfaction<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .participants.satisfaction.get({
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

export function getMetricsMeetingsMeetingIdParticipantsSharingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/sharing',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsMeetingsMeetingIdParticipantsSharingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsMeetingsMeetingIdParticipantsSharingQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .participants.sharing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingIdParticipantsSharing<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSharingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsMeetingsMeetingIdParticipantsSharingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .participants.sharing.get({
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

export function getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/meetings/{meetingId}/participants/{participantId}/qos',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .meetings(toValue(params))
        .participants(toValue(params2))
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMeetingsMeetingIdParticipantsParticipantIdQos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.meetings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .meetings(toValue(params))
          .participants(toValue(params2))
          .qos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsWebinarsQueryKey(
  options: Parameters<typeof client.metrics.webinars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars', keyArgs] as const
}

export function getMetricsWebinarsQueryOptions(
  options: Parameters<typeof client.metrics.webinars.get>[0],
) {
  return {
    queryKey: getMetricsWebinarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.webinars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinars<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.webinars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsWebinarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.webinars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsWebinarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.webinars.get({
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

export function getMetricsWebinarsWebinarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}', toValue(params), keyArgs] as const
}

export function getMetricsWebinarsWebinarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsWebinarsWebinarIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetricsWebinarsWebinarIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsWebinarsWebinarIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsWebinarsWebinarIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsWebinarsWebinarIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsWebinarsWebinarIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsWebinarsWebinarIdParticipantsQosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/qos',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsWebinarsWebinarIdParticipantsQosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsWebinarsWebinarIdParticipantsQosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .participants.qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarIdParticipantsQos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsWebinarsWebinarIdParticipantsQosQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .participants.qos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/satisfaction',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .participants.satisfaction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarIdParticipantsSatisfaction<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .participants.satisfaction.get({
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

export function getMetricsWebinarsWebinarIdParticipantsSharingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/sharing',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMetricsWebinarsWebinarIdParticipantsSharingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsWebinarsWebinarIdParticipantsSharingQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .participants.sharing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarIdParticipantsSharing<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSharingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsWebinarsWebinarIdParticipantsSharingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .participants.sharing.get({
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

export function getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/webinars/{webinarId}/participants/{participantId}/qos',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .webinars(toValue(params))
        .participants(toValue(params2))
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsWebinarsWebinarIdParticipantsParticipantIdQos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.webinars>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .webinars(toValue(params))
          .participants(toValue(params2))
          .qos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetricsZoomroomsQueryKey(
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms', keyArgs] as const
}

export function getMetricsZoomroomsQueryOptions(
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0],
) {
  return {
    queryKey: getMetricsZoomroomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.zoomrooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsZoomrooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsZoomroomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.zoomrooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsZoomroomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.zoomrooms.get({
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

export function getMetricsZoomroomsIssuesQueryKey(
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/issues', keyArgs] as const
}

export function getMetricsZoomroomsIssuesQueryOptions(
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0],
) {
  return {
    queryKey: getMetricsZoomroomsIssuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.zoomrooms.issues.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsZoomroomsIssues<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsZoomroomsIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsZoomroomsIssuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.zoomrooms.issues.get({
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

export function getMetricsZoomroomsZoomroomIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.zoomrooms>[0]>,
  options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/{zoomroomId}', toValue(params), keyArgs] as const
}

export function getMetricsZoomroomsZoomroomIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.zoomrooms>[0]>,
  options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsZoomroomsZoomroomIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics
        .zoomrooms(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsZoomroomsZoomroomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.zoomrooms>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsZoomroomsZoomroomIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetricsZoomroomsZoomroomIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics
          .zoomrooms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastMeetingsMeetingIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
) {
  return ['past_meetings', '/past_meetings/{meetingId}/files', toValue(params)] as const
}

export function getPastMeetingsMeetingIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastMeetingsMeetingIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_meetings(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastMeetingsMeetingIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastMeetingsMeetingIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastMeetingsMeetingIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_meetings(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastMeetingsMeetingIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
) {
  return ['past_meetings', '/past_meetings/{meetingId}/instances', toValue(params)] as const
}

export function getPastMeetingsMeetingIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastMeetingsMeetingIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_meetings(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastMeetingsMeetingIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastMeetingsMeetingIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastMeetingsMeetingIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_meetings(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastMeetingsMeetingIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
) {
  return ['past_meetings', '/past_meetings/{meetingId}/polls', toValue(params)] as const
}

export function getPastMeetingsMeetingIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastMeetingsMeetingIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_meetings(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastMeetingsMeetingIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastMeetingsMeetingIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_meetings(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastMeetingsMeetingUUIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
) {
  return ['past_meetings', '/past_meetings/{meetingUUID}', toValue(params)] as const
}

export function getPastMeetingsMeetingUUIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0],
) {
  return {
    queryKey: computed(() => getPastMeetingsMeetingUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_meetings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastMeetingsMeetingUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastMeetingsMeetingUUIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastMeetingsMeetingUUIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_meetings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastMeetingsMeetingUUIDParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'past_meetings',
    '/past_meetings/{meetingUUID}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPastMeetingsMeetingUUIDParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastMeetingsMeetingUUIDParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_meetings(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastMeetingsMeetingUUIDParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastMeetingsMeetingUUIDParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPastMeetingsMeetingUUIDParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_meetings(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarUUIDAbsenteesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'past_webinars',
    '/past_webinars/{WebinarUUID}/absentees',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPastWebinarsWebinarUUIDAbsenteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarUUIDAbsenteesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .absentees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarUUIDAbsentees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarUUIDAbsenteesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarUUIDAbsenteesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .absentees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
) {
  return ['past_webinars', '/past_webinars/{webinarId}/files', toValue(params)] as const
}

export function getPastWebinarsWebinarIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
) {
  return ['past_webinars', '/past_webinars/{webinarId}/instances', toValue(params)] as const
}

export function getPastWebinarsWebinarIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'past_webinars',
    '/past_webinars/{webinarId}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPastWebinarsWebinarIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarIdParticipantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
) {
  return ['past_webinars', '/past_webinars/{webinarId}/polls', toValue(params)] as const
}

export function getPastWebinarsWebinarIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPastWebinarsWebinarIdQaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
) {
  return ['past_webinars', '/past_webinars/{webinarId}/qa', toValue(params)] as const
}

export function getPastWebinarsWebinarIdQaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0],
) {
  return {
    queryKey: computed(() => getPastWebinarsWebinarIdQaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .past_webinars(toValue(params))
        .qa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePastWebinarsWebinarIdQa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.past_webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPastWebinarsWebinarIdQaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPastWebinarsWebinarIdQaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .past_webinars(toValue(params))
          .qa.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPhoneAutoReceptionistsMutationKey() {
  return ['phone', '/phone/auto_receptionists', 'POST'] as const
}

export function getPostPhoneAutoReceptionistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone.auto_receptionists.post>[0]
      options?: Parameters<typeof client.phone.auto_receptionists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneAutoReceptionistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.auto_receptionists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneAutoReceptionists<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.auto_receptionists.post>[0]
            options?: Parameters<typeof client.phone.auto_receptionists.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneAutoReceptionistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPhoneAutoReceptionistsAutoReceptionistIdMutationKey() {
  return ['phone', '/phone/auto_receptionists/{autoReceptionistId}', 'PATCH'] as const
}

export function getPatchPhoneAutoReceptionistsAutoReceptionistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneAutoReceptionistsAutoReceptionistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .auto_receptionists(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneAutoReceptionistsAutoReceptionistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.auto_receptionists>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneAutoReceptionistsAutoReceptionistIdMutationOptions<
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

export function getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers', 'POST'] as const
}

export function getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .auto_receptionists(toValue(params))
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']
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
    getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationKey() {
  return [
    'phone',
    '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers',
    'DELETE',
  ] as const
}

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .auto_receptionists(toValue(params))
        .phone_numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']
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
    getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdMutationKey() {
  return [
    'phone',
    '/phone/auto_receptionists/{autoReceptionistId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .auto_receptionists(toValue(params))
        .phone_numbers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.auto_receptionists>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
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
    getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneBlockedListQueryKey(
  options?: Parameters<typeof client.phone.blocked_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/blocked_list', keyArgs] as const
}

export function getPhoneBlockedListQueryOptions(
  options?: Parameters<typeof client.phone.blocked_list.get>[0],
) {
  return {
    queryKey: getPhoneBlockedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.blocked_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneBlockedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.blocked_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.blocked_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.blocked_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneBlockedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.blocked_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneBlockedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.blocked_list.get({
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

export function getPostPhoneBlockedListMutationKey() {
  return ['phone', '/phone/blocked_list', 'POST'] as const
}

export function getPostPhoneBlockedListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.blocked_list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.blocked_list.post>[0]
      options?: Parameters<typeof client.phone.blocked_list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneBlockedListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.blocked_list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneBlockedList<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.blocked_list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.blocked_list.post>[0]
            options?: Parameters<typeof client.phone.blocked_list.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneBlockedListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneBlockedListBlockedListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>,
) {
  return ['phone', '/phone/blocked_list/{blockedListId}', toValue(params)] as const
}

export function getPhoneBlockedListBlockedListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneBlockedListBlockedListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .blocked_list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneBlockedListBlockedListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneBlockedListBlockedListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneBlockedListBlockedListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .blocked_list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneBlockedListBlockedListIdMutationKey() {
  return ['phone', '/phone/blocked_list/{blockedListId}', 'DELETE'] as const
}

export function getDeletePhoneBlockedListBlockedListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneBlockedListBlockedListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.blocked_list(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.blocked_list>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneBlockedListBlockedListIdMutationOptions<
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

export function getPatchPhoneBlockedListBlockedListIdMutationKey() {
  return ['phone', '/phone/blocked_list/{blockedListId}', 'PATCH'] as const
}

export function getPatchPhoneBlockedListBlockedListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneBlockedListBlockedListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.blocked_list(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.blocked_list>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.blocked_list>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneBlockedListBlockedListIdMutationOptions<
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

export function getPostPhoneByocNumbersMutationKey() {
  return ['phone', '/phone/byoc_numbers', 'POST'] as const
}

export function getPostPhoneByocNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.byoc_numbers.post>[0]
      options?: Parameters<typeof client.phone.byoc_numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneByocNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.byoc_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneByocNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.byoc_numbers.post>[0]
            options?: Parameters<typeof client.phone.byoc_numbers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneByocNumbersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneCallLogsQueryKey(
  options?: Parameters<typeof client.phone.call_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_logs', keyArgs] as const
}

export function getPhoneCallLogsQueryOptions(
  options?: Parameters<typeof client.phone.call_logs.get>[0],
) {
  return {
    queryKey: getPhoneCallLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.call_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCallLogs<
  TData = Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneCallLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.call_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneCallLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.call_logs.get({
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

export function getPhoneCallQueuesQueryKey(
  options?: Parameters<typeof client.phone.call_queues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues', keyArgs] as const
}

export function getPhoneCallQueuesQueryOptions(
  options?: Parameters<typeof client.phone.call_queues.get>[0],
) {
  return {
    queryKey: getPhoneCallQueuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.call_queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCallQueues<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.call_queues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.call_queues.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.call_queues.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCallQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.call_queues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneCallQueuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.call_queues.get({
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

export function getPostPhoneCallQueuesMutationKey() {
  return ['phone', '/phone/call_queues', 'POST'] as const
}

export function getPostPhoneCallQueuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.call_queues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.call_queues.post>[0]
      options?: Parameters<typeof client.phone.call_queues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneCallQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.call_queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneCallQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.call_queues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.call_queues.post>[0]
            options?: Parameters<typeof client.phone.call_queues.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneCallQueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneCallQueuesCallQueueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
) {
  return ['phone', '/phone/call_queues/{callQueueId}', toValue(params)] as const
}

export function getPhoneCallQueuesCallQueueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneCallQueuesCallQueueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCallQueuesCallQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCallQueuesCallQueueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneCallQueuesCallQueueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .call_queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneCallQueuesCallQueueIdMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}', 'DELETE'] as const
}

export function getDeletePhoneCallQueuesCallQueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCallQueuesCallQueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.call_queues(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMutationOptions<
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

export function getPatchPhoneCallQueuesCallQueueIdMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}', 'PATCH'] as const
}

export function getPatchPhoneCallQueuesCallQueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneCallQueuesCallQueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.call_queues(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneCallQueuesCallQueueIdMutationOptions<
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

export function getPutPhoneCallQueuesCallQueueIdManagerMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/manager', 'PUT'] as const
}

export function getPutPhoneCallQueuesCallQueueIdManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPhoneCallQueuesCallQueueIdManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .manager.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPhoneCallQueuesCallQueueIdManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['manager']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPhoneCallQueuesCallQueueIdManagerMutationOptions<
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

export function getPostPhoneCallQueuesCallQueueIdMembersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'POST'] as const
}

export function getPostPhoneCallQueuesCallQueueIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneCallQueuesCallQueueIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneCallQueuesCallQueueIdMembersMutationOptions<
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

export function getDeletePhoneCallQueuesCallQueueIdMembersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'DELETE'] as const
}

export function getDeletePhoneCallQueuesCallQueueIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCallQueuesCallQueueIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.call_queues>['members']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['members']['delete']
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
  const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMembersMutationOptions<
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

export function getDeletePhoneCallQueuesCallQueueIdMembersMemberIdMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members/{memberId}', 'DELETE'] as const
}

export function getDeletePhoneCallQueuesCallQueueIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.call_queues>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCallQueuesCallQueueIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCallQueuesCallQueueIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.call_queues>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']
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
  const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMembersMemberIdMutationOptions<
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

export function getPostPhoneCallQueuesCallQueueIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/phone_numbers', 'POST'] as const
}

export function getPostPhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneCallQueuesCallQueueIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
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
  const mutationDefaults = getPostPhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/phone_numbers', 'DELETE'] as const
}

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCallQueuesCallQueueIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .phone_numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']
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
  const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdMutationKey() {
  return [
    'phone',
    '/phone/call_queues/{callQueueId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .phone_numbers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']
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
    getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneCallQueuesCallQueueIdRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues/{callQueueId}/recordings', toValue(params), keyArgs] as const
}

export function getPhoneCallQueuesCallQueueIdRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneCallQueuesCallQueueIdRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .call_queues(toValue(params))
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCallQueuesCallQueueIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.call_queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCallQueuesCallQueueIdRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPhoneCallQueuesCallQueueIdRecordingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .call_queues(toValue(params))
          .recordings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneCallingPlansQueryKey() {
  return ['phone', '/phone/calling_plans'] as const
}

export function getPhoneCallingPlansQueryOptions(
  options?: Parameters<typeof client.phone.calling_plans.get>[0],
) {
  return {
    queryKey: getPhoneCallingPlansQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.calling_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCallingPlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.calling_plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCallingPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.calling_plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneCallingPlansQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.calling_plans.get({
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

export function getPhoneCommonAreaPhonesQueryKey(
  options?: Parameters<typeof client.phone.common_area_phones.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/common_area_phones', keyArgs] as const
}

export function getPhoneCommonAreaPhonesQueryOptions(
  options?: Parameters<typeof client.phone.common_area_phones.get>[0],
) {
  return {
    queryKey: getPhoneCommonAreaPhonesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.common_area_phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCommonAreaPhones<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCommonAreaPhonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.common_area_phones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneCommonAreaPhonesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.common_area_phones.get({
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

export function getPostPhoneCommonAreaPhonesMutationKey() {
  return ['phone', '/phone/common_area_phones', 'POST'] as const
}

export function getPostPhoneCommonAreaPhonesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.common_area_phones.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone.common_area_phones.post>[0]
      options?: Parameters<typeof client.phone.common_area_phones.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneCommonAreaPhonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.common_area_phones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneCommonAreaPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.common_area_phones.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.common_area_phones.post>[0]
            options?: Parameters<typeof client.phone.common_area_phones.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneCommonAreaPhonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>,
) {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', toValue(params)] as const
}

export function getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .common_area_phones(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneCommonAreaPhonesCommonAreaPhoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .common_area_phones(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdMutationKey() {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', 'DELETE'] as const
}

export function getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .common_area_phones(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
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

export function getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationKey() {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', 'PATCH'] as const
}

export function getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .common_area_phones(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.common_area_phones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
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

export function getPutPhoneCompanyNumberMutationKey() {
  return ['phone', '/phone/company_number', 'PUT'] as const
}

export function getPutPhoneCompanyNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.company_number.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.company_number.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.company_number.put>[0]
      options?: Parameters<typeof client.phone.company_number.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPhoneCompanyNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.company_number.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPhoneCompanyNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.company_number.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.company_number.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.company_number.put>[0]
            options?: Parameters<typeof client.phone.company_number.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPhoneCompanyNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneDevicesQueryKey(options: Parameters<typeof client.phone.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/devices', keyArgs] as const
}

export function getPhoneDevicesQueryOptions(
  options: Parameters<typeof client.phone.devices.get>[0],
) {
  return {
    queryKey: getPhoneDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.devices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneDevices<
  TData = Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.devices.get({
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

export function getPostPhoneDevicesMutationKey() {
  return ['phone', '/phone/devices', 'POST'] as const
}

export function getPostPhoneDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.devices.post>[0]
      options?: Parameters<typeof client.phone.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.phone.devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.phone.devices.post>[0]
            options?: Parameters<typeof client.phone.devices.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneDevicesDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>,
) {
  return ['phone', '/phone/devices/{deviceId}', toValue(params)] as const
}

export function getPhoneDevicesDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneDevicesDeviceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneDevicesDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneDevicesDeviceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneDevicesDeviceIdMutationKey() {
  return ['phone', '/phone/devices/{deviceId}', 'DELETE'] as const
}

export function getDeletePhoneDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.devices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.devices>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPhoneDevicesDeviceIdMutationKey() {
  return ['phone', '/phone/devices/{deviceId}', 'PATCH'] as const
}

export function getPatchPhoneDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.devices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.devices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.devices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.devices>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPhoneMetricsCallLogsQueryKey(
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/metrics/call_logs', keyArgs] as const
}

export function getPhoneMetricsCallLogsQueryOptions(
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0],
) {
  return {
    queryKey: getPhoneMetricsCallLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.metrics.call_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneMetricsCallLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneMetricsCallLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.metrics.call_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneMetricsCallLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.metrics.call_logs.get({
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

export function getPhoneMetricsCallLogsCallIdQosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
) {
  return ['phone', '/phone/metrics/call_logs/{callId}/qos', toValue(params)] as const
}

export function getPhoneMetricsCallLogsCallIdQosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneMetricsCallLogsCallIdQosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.metrics
        .call_logs(toValue(params))
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneMetricsCallLogsCallIdQos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneMetricsCallLogsCallIdQosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneMetricsCallLogsCallIdQosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.metrics
          .call_logs(toValue(params))
          .qos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneMetricsCallLogsCallIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
) {
  return ['phone', '/phone/metrics/call_logs/{call_id}', toValue(params)] as const
}

export function getPhoneMetricsCallLogsCallIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneMetricsCallLogsCallIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.metrics
        .call_logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneMetricsCallLogsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.metrics.call_logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneMetricsCallLogsCallIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneMetricsCallLogsCallIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.metrics
          .call_logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersQueryKey(options?: Parameters<typeof client.phone.numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions(
  options?: Parameters<typeof client.phone.numbers.get>[0],
) {
  return {
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.numbers.get({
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

export function getPhoneNumbersNumberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.numbers>[0]>,
) {
  return ['phone', '/phone/numbers/{numberId}', toValue(params)] as const
}

export function getPhoneNumbersNumberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.numbers>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersNumberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .numbers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.numbers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersNumberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersNumberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .numbers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersNumberIdMutationKey() {
  return ['phone', '/phone/numbers/{numberId}', 'PATCH'] as const
}

export function getPatchPhoneNumbersNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.numbers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.numbers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersNumberIdMutationOptions<TError, TOnMutateResult>(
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

export function getPhoneRecordingsQueryKey(
  options?: Parameters<typeof client.phone.recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/recordings', keyArgs] as const
}

export function getPhoneRecordingsQueryOptions(
  options?: Parameters<typeof client.phone.recordings.get>[0],
) {
  return {
    queryKey: getPhoneRecordingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneRecordings<
  TData = Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.recordings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.recordings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneRecordingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.recordings.get({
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

export function getPhoneReportsOperationlogsQueryKey(
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/reports/operationlogs', keyArgs] as const
}

export function getPhoneReportsOperationlogsQueryOptions(
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0],
) {
  return {
    queryKey: getPhoneReportsOperationlogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.reports.operationlogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneReportsOperationlogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneReportsOperationlogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.reports.operationlogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneReportsOperationlogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.reports.operationlogs.get({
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

export function getPhoneSettingTemplatesQueryKey(
  options?: Parameters<typeof client.phone.setting_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates', keyArgs] as const
}

export function getPhoneSettingTemplatesQueryOptions(
  options?: Parameters<typeof client.phone.setting_templates.get>[0],
) {
  return {
    queryKey: getPhoneSettingTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.setting_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSettingTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSettingTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.setting_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneSettingTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.setting_templates.get({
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

export function getPostPhoneSettingTemplatesMutationKey() {
  return ['phone', '/phone/setting_templates', 'POST'] as const
}

export function getPostPhoneSettingTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.setting_templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone.setting_templates.post>[0]
      options?: Parameters<typeof client.phone.setting_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneSettingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.setting_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneSettingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.setting_templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.setting_templates.post>[0]
            options?: Parameters<typeof client.phone.setting_templates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneSettingTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneSettingTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.setting_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates/{templateId}', toValue(params), keyArgs] as const
}

export function getPhoneSettingTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.setting_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneSettingTemplatesTemplateIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .setting_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSettingTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.setting_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSettingTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneSettingTemplatesTemplateIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .setting_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneSettingTemplatesTemplateIdMutationKey() {
  return ['phone', '/phone/setting_templates/{templateId}', 'PATCH'] as const
}

export function getPatchPhoneSettingTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.setting_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneSettingTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .setting_templates(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneSettingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.setting_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.setting_templates>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneSettingTemplatesTemplateIdMutationOptions<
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

export function getPhoneSharedLineGroupsQueryKey(
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/shared_line_groups', keyArgs] as const
}

export function getPhoneSharedLineGroupsQueryOptions(
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0],
) {
  return {
    queryKey: getPhoneSharedLineGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.shared_line_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSharedLineGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSharedLineGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.shared_line_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneSharedLineGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.shared_line_groups.get({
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

export function getPostPhoneSharedLineGroupsMutationKey() {
  return ['phone', '/phone/shared_line_groups', 'POST'] as const
}

export function getPostPhoneSharedLineGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone.shared_line_groups.post>[0]
      options?: Parameters<typeof client.phone.shared_line_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneSharedLineGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.shared_line_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneSharedLineGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone.shared_line_groups.post>[0]
            options?: Parameters<typeof client.phone.shared_line_groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneSharedLineGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneSharedLineGroupsSharedLineGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
) {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', toValue(params)] as const
}

export function getPhoneSharedLineGroupsSharedLineGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneSharedLineGroupsSharedLineGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSharedLineGroupsSharedLineGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSharedLineGroupsSharedLineGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneSharedLineGroupsSharedLineGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .shared_line_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', 'DELETE'] as const
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneSharedLineGroupsSharedLineGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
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

export function getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', 'PATCH'] as const
}

export function getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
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

export function getPostPhoneSharedLineGroupsSharedLineGroupIdMembersMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/members', 'POST'] as const
}

export function getPostPhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneSharedLineGroupsSharedLineGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['post']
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
  const mutationDefaults = getPostPhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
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

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/members', 'DELETE'] as const
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['members']['delete']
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
  const mutationDefaults = getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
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

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdMutationKey() {
  return [
    'phone',
    '/phone/shared_line_groups/{sharedLineGroupId}/members/{memberId}',
    'DELETE',
  ] as const
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']>['delete']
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
    getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdMutationOptions<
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

export function getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers', 'POST'] as const
}

export function getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']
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
  const mutationDefaults = getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdMutationKey() {
  return [
    'phone',
    '/phone/shared_line_groups/{sharedLineGroupId}/phone_numbers/{phoneNumberId}',
    'DELETE',
  ] as const
}

export function getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .shared_line_groups(toValue(params))
        .phone_numbers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.shared_line_groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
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
    getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneSipTrunkTrunksQueryKey(
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sip_trunk/trunks', keyArgs] as const
}

export function getPhoneSipTrunkTrunksQueryOptions(
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0],
) {
  return {
    queryKey: getPhoneSipTrunkTrunksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.sip_trunk.trunks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSipTrunkTrunks<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSipTrunkTrunksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneSipTrunkTrunksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.sip_trunk.trunks.get({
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

export function getPhoneSitesQueryKey(options?: Parameters<typeof client.phone.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sites', keyArgs] as const
}

export function getPhoneSitesQueryOptions(options?: Parameters<typeof client.phone.sites.get>[0]) {
  return {
    queryKey: getPhoneSitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSites<
  TData = Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneSitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.sites.get({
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

export function getPostPhoneSitesMutationKey() {
  return ['phone', '/phone/sites', 'POST'] as const
}

export function getPostPhoneSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.sites.post>[0]
      options?: Parameters<typeof client.phone.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneSites<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.phone.sites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.phone.sites.post>[0]
            options?: Parameters<typeof client.phone.sites.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneSitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneSitesSiteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>,
) {
  return ['phone', '/phone/sites/{siteId}', toValue(params)] as const
}

export function getPhoneSitesSiteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneSitesSiteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneSitesSiteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneSitesSiteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneSitesSiteIdMutationKey() {
  return ['phone', '/phone/sites/{siteId}', 'DELETE'] as const
}

export function getDeletePhoneSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.sites>['delete']>[0]
      options: Parameters<ReturnType<typeof client.phone.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.sites(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.sites>['delete']>[0]
            options: Parameters<ReturnType<typeof client.phone.sites>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPhoneSitesSiteIdMutationKey() {
  return ['phone', '/phone/sites/{siteId}', 'PATCH'] as const
}

export function getPatchPhoneSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.sites(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.sites>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.sites>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneUsersQueryKey(options?: Parameters<typeof client.phone.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users', keyArgs] as const
}

export function getPhoneUsersQueryOptions(options?: Parameters<typeof client.phone.users.get>[0]) {
  return {
    queryKey: getPhoneUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsers<
  TData = Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone.users.get({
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

export function getPhoneUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
) {
  return ['phone', '/phone/users/{userId}', toValue(params)] as const
}

export function getPhoneUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneUsersUserIdMutationKey() {
  return ['phone', '/phone/users/{userId}', 'PATCH'] as const
}

export function getPatchPhoneUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneUsersUserIdCallLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/call_logs', toValue(params), keyArgs] as const
}

export function getPhoneUsersUserIdCallLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneUsersUserIdCallLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .call_logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsersUserIdCallLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneUsersUserIdCallLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneUsersUserIdCallLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .users(toValue(params))
          .call_logs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneUsersUserIdCallLogsCallLogIdMutationKey() {
  return ['phone', '/phone/users/{userId}/call_logs/{callLogId}', 'DELETE'] as const
}

export function getDeletePhoneUsersUserIdCallLogsCallLogIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['call_logs']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneUsersUserIdCallLogsCallLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .call_logs(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneUsersUserIdCallLogsCallLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['call_logs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']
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
  const mutationDefaults = getDeletePhoneUsersUserIdCallLogsCallLogIdMutationOptions<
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

export function getPostPhoneUsersUserIdCallingPlansMutationKey() {
  return ['phone', '/phone/users/{userId}/calling_plans', 'POST'] as const
}

export function getPostPhoneUsersUserIdCallingPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneUsersUserIdCallingPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .calling_plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneUsersUserIdCallingPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['calling_plans']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneUsersUserIdCallingPlansMutationOptions<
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

export function getDeletePhoneUsersUserIdCallingPlansTypeMutationKey() {
  return ['phone', '/phone/users/{userId}/calling_plans/{type}', 'DELETE'] as const
}

export function getDeletePhoneUsersUserIdCallingPlansTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['calling_plans']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneUsersUserIdCallingPlansTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .calling_plans(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneUsersUserIdCallingPlansType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['calling_plans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']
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
  const mutationDefaults = getDeletePhoneUsersUserIdCallingPlansTypeMutationOptions<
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

export function getPostPhoneUsersUserIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/users/{userId}/phone_numbers', 'POST'] as const
}

export function getPostPhoneUsersUserIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneUsersUserIdPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneUsersUserIdPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneUsersUserIdPhoneNumbersMutationOptions<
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

export function getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdMutationKey() {
  return ['phone', '/phone/users/{userId}/phone_numbers/{phoneNumberId}', 'DELETE'] as const
}

export function getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['phone_numbers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .phone_numbers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneUsersUserIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['phone_numbers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']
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
  const mutationDefaults = getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneUsersUserIdRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/recordings', toValue(params), keyArgs] as const
}

export function getPhoneUsersUserIdRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneUsersUserIdRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .recordings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsersUserIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneUsersUserIdRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneUsersUserIdRecordingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .users(toValue(params))
          .recordings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneUsersUserIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
) {
  return ['phone', '/phone/users/{userId}/settings', toValue(params)] as const
}

export function getPhoneUsersUserIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneUsersUserIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneUsersUserIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneUsersUserIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .users(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPhoneUsersUserIdSettingsSettingTypeMutationKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'POST'] as const
}

export function getPostPhoneUsersUserIdSettingsSettingTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneUsersUserIdSettingsSettingTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .settings(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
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
  const mutationDefaults = getPostPhoneUsersUserIdSettingsSettingTypeMutationOptions<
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

export function getDeletePhoneUsersUserIdSettingsSettingTypeMutationKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'DELETE'] as const
}

export function getDeletePhoneUsersUserIdSettingsSettingTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneUsersUserIdSettingsSettingTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .settings(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']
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
  const mutationDefaults = getDeletePhoneUsersUserIdSettingsSettingTypeMutationOptions<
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

export function getPatchPhoneUsersUserIdSettingsSettingTypeMutationKey() {
  return ['phone', '/phone/users/{userId}/settings/{settingType}', 'PATCH'] as const
}

export function getPatchPhoneUsersUserIdSettingsSettingTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneUsersUserIdSettingsSettingTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .settings(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phone.users>['settings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']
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
  const mutationDefaults = getPatchPhoneUsersUserIdSettingsSettingTypeMutationOptions<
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

export function getPhoneUsersUserIdVoiceMailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/voice_mails', toValue(params), keyArgs] as const
}

export function getPhoneUsersUserIdVoiceMailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneUsersUserIdVoiceMailsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone
        .users(toValue(params))
        .voice_mails.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneUsersUserIdVoiceMails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneUsersUserIdVoiceMailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneUsersUserIdVoiceMailsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone
          .users(toValue(params))
          .voice_mails.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneVoiceMailsVoicemailIdMutationKey() {
  return ['phone', '/phone/voice_mails/{voicemailId}', 'DELETE'] as const
}

export function getDeletePhoneVoiceMailsVoicemailIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone.voice_mails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneVoiceMailsVoicemailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.voice_mails(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneVoiceMailsVoicemailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone.voice_mails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone.voice_mails>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneVoiceMailsVoicemailIdMutationOptions<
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

export function getReportActivitiesQueryKey(
  options?: Parameters<typeof client.report.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/activities', keyArgs] as const
}

export function getReportActivitiesQueryOptions(
  options?: Parameters<typeof client.report.activities.get>[0],
) {
  return {
    queryKey: getReportActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.activities.get({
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

export function getReportCloudRecordingQueryKey(
  options: Parameters<typeof client.report.cloud_recording.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/cloud_recording', keyArgs] as const
}

export function getReportCloudRecordingQueryOptions(
  options: Parameters<typeof client.report.cloud_recording.get>[0],
) {
  return {
    queryKey: getReportCloudRecordingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.cloud_recording.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportCloudRecording<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.cloud_recording.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportCloudRecordingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.cloud_recording.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportCloudRecordingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.cloud_recording.get({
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

export function getReportDailyQueryKey(options?: Parameters<typeof client.report.daily.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/daily', keyArgs] as const
}

export function getReportDailyQueryOptions(
  options?: Parameters<typeof client.report.daily.get>[0],
) {
  return {
    queryKey: getReportDailyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportDaily<
  TData = Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.daily.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
          ReturnType<typeof getReportDailyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportDailyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.daily.get({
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

export function getReportMeetingsMeetingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
) {
  return ['report', '/report/meetings/{meetingId}', toValue(params)] as const
}

export function getReportMeetingsMeetingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportMeetingsMeetingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .meetings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportMeetingsMeetingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportMeetingsMeetingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .meetings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportMeetingsMeetingIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/meetings/{meetingId}/participants', toValue(params), keyArgs] as const
}

export function getReportMeetingsMeetingIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportMeetingsMeetingIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .meetings(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportMeetingsMeetingIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportMeetingsMeetingIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getReportMeetingsMeetingIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .meetings(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportMeetingsMeetingIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
) {
  return ['report', '/report/meetings/{meetingId}/polls', toValue(params)] as const
}

export function getReportMeetingsMeetingIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportMeetingsMeetingIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .meetings(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.meetings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportMeetingsMeetingIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportMeetingsMeetingIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .meetings(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportOperationlogsQueryKey(
  options: Parameters<typeof client.report.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/operationlogs', keyArgs] as const
}

export function getReportOperationlogsQueryOptions(
  options: Parameters<typeof client.report.operationlogs.get>[0],
) {
  return {
    queryKey: getReportOperationlogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.operationlogs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportOperationlogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.operationlogs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.operationlogs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.operationlogs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportOperationlogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.operationlogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportOperationlogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.operationlogs.get({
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

export function getReportTelephoneQueryKey(
  options: Parameters<typeof client.report.telephone.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/telephone', keyArgs] as const
}

export function getReportTelephoneQueryOptions(
  options: Parameters<typeof client.report.telephone.get>[0],
) {
  return {
    queryKey: getReportTelephoneQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.telephone.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportTelephone<
  TData = Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.telephone.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
          ReturnType<typeof getReportTelephoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.telephone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportTelephoneQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.telephone.get({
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

export function getReportUsersQueryKey(options: Parameters<typeof client.report.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users', keyArgs] as const
}

export function getReportUsersQueryOptions(options: Parameters<typeof client.report.users.get>[0]) {
  return {
    queryKey: getReportUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportUsers<
  TData = Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
          ReturnType<typeof getReportUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.users.get({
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

export function getReportUsersUserIdMeetingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.users>[0]>,
  options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users/{userId}/meetings', toValue(params), keyArgs] as const
}

export function getReportUsersUserIdMeetingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.users>[0]>,
  options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportUsersUserIdMeetingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .users(toValue(params))
        .meetings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportUsersUserIdMeetings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportUsersUserIdMeetingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportUsersUserIdMeetingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .users(toValue(params))
          .meetings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportWebinarsWebinarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
) {
  return ['report', '/report/webinars/{webinarId}', toValue(params)] as const
}

export function getReportWebinarsWebinarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportWebinarsWebinarIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .webinars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportWebinarsWebinarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportWebinarsWebinarIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .webinars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportWebinarsWebinarIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/webinars/{webinarId}/participants', toValue(params), keyArgs] as const
}

export function getReportWebinarsWebinarIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportWebinarsWebinarIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .webinars(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportWebinarsWebinarIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getReportWebinarsWebinarIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .webinars(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportWebinarsWebinarIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
) {
  return ['report', '/report/webinars/{webinarId}/polls', toValue(params)] as const
}

export function getReportWebinarsWebinarIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportWebinarsWebinarIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .webinars(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportWebinarsWebinarIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportWebinarsWebinarIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .webinars(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportWebinarsWebinarIdQaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
) {
  return ['report', '/report/webinars/{webinarId}/qa', toValue(params)] as const
}

export function getReportWebinarsWebinarIdQaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportWebinarsWebinarIdQaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .webinars(toValue(params))
        .qa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportWebinarsWebinarIdQa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportWebinarsWebinarIdQaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportWebinarsWebinarIdQaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .webinars(toValue(params))
          .qa.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
) {
  return ['roles', '/roles/{roleId}', toValue(params)] as const
}

export function getRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getRolesRoleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesRoleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRolesRoleIdMutationKey() {
  return ['roles', '/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesRoleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRolesRoleIdMutationKey() {
  return ['roles', '/roles/{roleId}', 'PATCH'] as const
}

export function getPatchRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRolesRoleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesRoleIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{roleId}/members', toValue(params), keyArgs] as const
}

export function getRolesRoleIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getRolesRoleIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .roles(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRolesRoleIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRolesRoleIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesRoleIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .roles(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRolesRoleIdMembersMutationKey() {
  return ['roles', '/roles/{roleId}/members', 'POST'] as const
}

export function getPostRolesRoleIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesRoleIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRolesRoleIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.roles>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['members']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesRoleIdMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRolesRoleIdMembersMemberIdMutationKey() {
  return ['roles', '/roles/{roleId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteRolesRoleIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.roles>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesRoleIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .roles(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.roles>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.roles>['members']>['delete']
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
  const mutationDefaults = getDeleteRolesRoleIdMembersMemberIdMutationOptions<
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

export function getRoomsQueryKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function getRoomsQueryOptions(options?: Parameters<typeof client.rooms.get>[0]) {
  return {
    queryKey: getRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRooms<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
          ReturnType<typeof getRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.get({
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

export function getPostRoomsMutationKey() {
  return ['rooms', '/rooms', 'POST'] as const
}

export function getPostRoomsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.post>[0]
      options?: Parameters<typeof client.rooms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.post>[0]
            options?: Parameters<typeof client.rooms.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoomsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsAccountProfileQueryKey() {
  return ['rooms', '/rooms/account_profile'] as const
}

export function getRoomsAccountProfileQueryOptions(
  options?: Parameters<typeof client.rooms.account_profile.get>[0],
) {
  return {
    queryKey: getRoomsAccountProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.account_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsAccountProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsAccountProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.account_profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsAccountProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.account_profile.get({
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

export function getPatchRoomsAccountProfileMutationKey() {
  return ['rooms', '/rooms/account_profile', 'PATCH'] as const
}

export function getPatchRoomsAccountProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rooms.account_profile.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.account_profile.patch>[0]
      options?: Parameters<typeof client.rooms.account_profile.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsAccountProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.account_profile.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsAccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_profile.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.account_profile.patch>[0]
            options?: Parameters<typeof client.rooms.account_profile.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsAccountProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsAccountSettingsQueryKey(
  options: Parameters<typeof client.rooms.account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/account_settings', keyArgs] as const
}

export function getRoomsAccountSettingsQueryOptions(
  options: Parameters<typeof client.rooms.account_settings.get>[0],
) {
  return {
    queryKey: getRoomsAccountSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.account_settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsAccountSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsAccountSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rooms.account_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsAccountSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.account_settings.get({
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

export function getPatchRoomsAccountSettingsMutationKey() {
  return ['rooms', '/rooms/account_settings', 'PATCH'] as const
}

export function getPatchRoomsAccountSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rooms.account_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.account_settings.patch>[0]
      options: Parameters<typeof client.rooms.account_settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.account_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.account_settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.account_settings.patch>[0]
            options: Parameters<typeof client.rooms.account_settings.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsAccountSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsDigitalSignageQueryKey(
  options?: Parameters<typeof client.rooms.digital_signage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/digital_signage', keyArgs] as const
}

export function getRoomsDigitalSignageQueryOptions(
  options?: Parameters<typeof client.rooms.digital_signage.get>[0],
) {
  return {
    queryKey: getRoomsDigitalSignageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.digital_signage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsDigitalSignage<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsDigitalSignageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.digital_signage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsDigitalSignageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.digital_signage.get({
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

export function getPatchRoomsEventsMutationKey() {
  return ['rooms', '/rooms/events', 'PATCH'] as const
}

export function getPatchRoomsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.events.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.events.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.events.patch>[0]
      options?: Parameters<typeof client.rooms.events.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.events.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.events.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.events.patch>[0]
            options?: Parameters<typeof client.rooms.events.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsLocationsQueryKey(
  options?: Parameters<typeof client.rooms.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations', keyArgs] as const
}

export function getRoomsLocationsQueryOptions(
  options?: Parameters<typeof client.rooms.locations.get>[0],
) {
  return {
    queryKey: getRoomsLocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsLocations<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
          ReturnType<typeof getRoomsLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsLocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.locations.get({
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

export function getPostRoomsLocationsMutationKey() {
  return ['rooms', '/rooms/locations', 'POST'] as const
}

export function getPostRoomsLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.locations.post>[0]
      options?: Parameters<typeof client.rooms.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoomsLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoomsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.locations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.locations.post>[0]
            options?: Parameters<typeof client.rooms.locations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoomsLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsLocationsStructureQueryKey() {
  return ['rooms', '/rooms/locations/structure'] as const
}

export function getRoomsLocationsStructureQueryOptions(
  options?: Parameters<typeof client.rooms.locations.structure.get>[0],
) {
  return {
    queryKey: getRoomsLocationsStructureQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.locations.structure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsLocationsStructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.structure.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsLocationsStructureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.locations.structure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsLocationsStructureQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.locations.structure.get({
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

export function getPatchRoomsLocationsStructureMutationKey() {
  return ['rooms', '/rooms/locations/structure', 'PATCH'] as const
}

export function getPatchRoomsLocationsStructureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.locations.structure.patch>[0]
      options?: Parameters<typeof client.rooms.locations.structure.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsLocationsStructureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.locations.structure.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsLocationsStructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.locations.structure.patch>[0]
            options?: Parameters<typeof client.rooms.locations.structure.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsLocationsStructureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsLocationsLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
) {
  return ['rooms', '/rooms/locations/{locationId}', toValue(params)] as const
}

export function getRoomsLocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsLocationsLocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsLocationsLocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsLocationsLocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchRoomsLocationsLocationIdMutationKey() {
  return ['rooms', '/rooms/locations/{locationId}', 'PATCH'] as const
}

export function getPatchRoomsLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.locations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms.locations>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsLocationsLocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutRoomsLocationsLocationIdLocationMutationKey() {
  return ['rooms', '/rooms/locations/{locationId}/location', 'PUT'] as const
}

export function getPutRoomsLocationsLocationIdLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[0]
      options?: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoomsLocationsLocationIdLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms
        .locations(toValue(params))
        .location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoomsLocationsLocationIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[0]
            options?: Parameters<ReturnType<typeof client.rooms.locations>['location']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoomsLocationsLocationIdLocationMutationOptions<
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

export function getRoomsLocationsLocationIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations/{locationId}/settings', toValue(params), keyArgs] as const
}

export function getRoomsLocationsLocationIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsLocationsLocationIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms
        .locations(toValue(params))
        .settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsLocationsLocationIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsLocationsLocationIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsLocationsLocationIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms
          .locations(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchRoomsLocationsLocationIdSettingsMutationKey() {
  return ['rooms', '/rooms/locations/{locationId}/settings', 'PATCH'] as const
}

export function getPatchRoomsLocationsLocationIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[0]
      options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsLocationsLocationIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms
        .locations(toValue(params))
        .settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsLocationsLocationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[0]
            options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsLocationsLocationIdSettingsMutationOptions<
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

export function getPatchRoomsIdEventsMutationKey() {
  return ['rooms', '/rooms/{id}/events', 'PATCH'] as const
}

export function getPatchRoomsIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['events']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsIdEventsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsRoomIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
) {
  return ['rooms', '/rooms/{roomId}', toValue(params)] as const
}

export function getRoomsRoomIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsRoomIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsRoomIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsRoomIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rooms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{roomId}', 'DELETE'] as const
}

export function getDeleteRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{roomId}', 'PATCH'] as const
}

export function getPatchRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsRoomIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
) {
  return ['rooms', '/rooms/{roomId}/devices', toValue(params)] as const
}

export function getRoomsRoomIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsRoomIdDevicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsRoomIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsRoomIdDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsRoomIdDevicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rooms(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRoomsRoomIdDevicesDeviceIdAppVersionMutationKey() {
  return ['rooms', '/rooms/{roomId}/devices/{deviceId}/app_version', 'PUT'] as const
}

export function getPutRoomsRoomIdDevicesDeviceIdAppVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rooms>['devices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoomsRoomIdDevicesDeviceIdAppVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .devices(toValue(params2))
        .app_version.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoomsRoomIdDevicesDeviceIdAppVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rooms>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']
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
  const mutationDefaults = getPutRoomsRoomIdDevicesDeviceIdAppVersionMutationOptions<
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

export function getPutRoomsRoomIdLocationMutationKey() {
  return ['rooms', '/rooms/{roomId}/location', 'PUT'] as const
}

export function getPutRoomsRoomIdLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms>['location']['put']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['location']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoomsRoomIdLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoomsRoomIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms>['location']['put']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['location']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoomsRoomIdLocationMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsRoomIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{roomId}/settings', toValue(params), keyArgs] as const
}

export function getRoomsRoomIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsRoomIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsRoomIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsRoomIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsRoomIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rooms(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchRoomsRoomIdSettingsMutationKey() {
  return ['rooms', '/rooms/{roomId}/settings', 'PATCH'] as const
}

export function getPatchRoomsRoomIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoomsRoomIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoomsRoomIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoomsRoomIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getSipPhonesQueryKey(options?: Parameters<typeof client.sip_phones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip_phones', '/sip_phones', keyArgs] as const
}

export function getSipPhonesQueryOptions(options?: Parameters<typeof client.sip_phones.get>[0]) {
  return {
    queryKey: getSipPhonesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sip_phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSipPhones<
  TData = Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
          ReturnType<typeof getSipPhonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip_phones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSipPhonesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sip_phones.get({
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

export function getPostSipPhonesMutationKey() {
  return ['sip_phones', '/sip_phones', 'POST'] as const
}

export function getPostSipPhonesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sip_phones.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sip_phones.post>[0]
      options?: Parameters<typeof client.sip_phones.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSipPhonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sip_phones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSipPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sip_phones.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sip_phones.post>[0]
            options?: Parameters<typeof client.sip_phones.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSipPhonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSipPhonesPhoneIdMutationKey() {
  return ['sip_phones', '/sip_phones/{phoneId}', 'DELETE'] as const
}

export function getDeleteSipPhonesPhoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sip_phones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSipPhonesPhoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sip_phones(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sip_phones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sip_phones>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSipPhonesPhoneIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSipPhonesPhoneIdMutationKey() {
  return ['sip_phones', '/sip_phones/{phoneId}', 'PATCH'] as const
}

export function getPatchSipPhonesPhoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sip_phones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sip_phones>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sip_phones>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSipPhonesPhoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sip_phones(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sip_phones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sip_phones>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sip_phones>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSipPhonesPhoneIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSipTrunkNumbersQueryKey() {
  return ['sip_trunk', '/sip_trunk/numbers'] as const
}

export function getSipTrunkNumbersQueryOptions(
  options?: Parameters<typeof client.sip_trunk.numbers.get>[0],
) {
  return {
    queryKey: getSipTrunkNumbersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sip_trunk.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSipTrunkNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSipTrunkNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip_trunk.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSipTrunkNumbersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sip_trunk.numbers.get({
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

export function getTrackingFieldsQueryKey() {
  return ['tracking_fields', '/tracking_fields'] as const
}

export function getTrackingFieldsQueryOptions(
  options?: Parameters<typeof client.tracking_fields.get>[0],
) {
  return {
    queryKey: getTrackingFieldsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tracking_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrackingFields<
  TData = Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
          ReturnType<typeof getTrackingFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrackingFieldsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tracking_fields.get({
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

export function getPostTrackingFieldsMutationKey() {
  return ['tracking_fields', '/tracking_fields', 'POST'] as const
}

export function getPostTrackingFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tracking_fields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tracking_fields.post>[0]
      options?: Parameters<typeof client.tracking_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingFields<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tracking_fields.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tracking_fields.post>[0]
            options?: Parameters<typeof client.tracking_fields.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackingFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackingFieldsFieldIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>,
) {
  return ['tracking_fields', '/tracking_fields/{fieldId}', toValue(params)] as const
}

export function getTrackingFieldsFieldIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>,
  options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrackingFieldsFieldIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tracking_fields(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTrackingFieldsFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrackingFieldsFieldIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTrackingFieldsFieldIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tracking_fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTrackingFieldsFieldIdMutationKey() {
  return ['tracking_fields', '/tracking_fields/{fieldId}', 'DELETE'] as const
}

export function getDeleteTrackingFieldsFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrackingFieldsFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_fields(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tracking_fields>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTrackingFieldsFieldIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTrackingFieldsFieldIdMutationKey() {
  return ['tracking_fields', '/tracking_fields/{fieldId}', 'PATCH'] as const
}

export function getPatchTrackingFieldsFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingFieldsFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_fields(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tracking_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tracking_fields>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingFieldsFieldIdMutationOptions<TError, TOnMutateResult>(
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

export function getTspQueryKey() {
  return ['tsp', '/tsp'] as const
}

export function getTspQueryOptions(options?: Parameters<typeof client.tsp.get>[0]) {
  return {
    queryKey: getTspQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tsp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTsp<
  TData = Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
          ReturnType<typeof getTspQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tsp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTspQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tsp.get({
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

export function getPatchTspMutationKey() {
  return ['tsp', '/tsp', 'PATCH'] as const
}

export function getPatchTspMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tsp.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tsp.patch>[0]
      options?: Parameters<typeof client.tsp.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTspMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tsp.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTsp<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tsp.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tsp.patch>[0]
            options?: Parameters<typeof client.tsp.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTspMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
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
      queryKey: getUsersQueryKey(clientOptions),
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

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersEmailQueryKey(options: Parameters<typeof client.users.email.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/email', keyArgs] as const
}

export function getUsersEmailQueryOptions(options: Parameters<typeof client.users.email.get>[0]) {
  return {
    queryKey: getUsersEmailQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.email.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersEmail<
  TData = Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.email.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersEmailQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.email.get({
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

export function getUsersMeZakQueryKey() {
  return ['users', '/users/me/zak'] as const
}

export function getUsersMeZakQueryOptions(options?: Parameters<typeof client.users.me.zak.get>[0]) {
  return {
    queryKey: getUsersMeZakQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.zak.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeZak<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.zak.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeZakQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.zak.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeZakQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.zak.get({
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

export function getUsersVanityNameQueryKey(
  options: Parameters<typeof client.users.vanity_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/vanity_name', keyArgs] as const
}

export function getUsersVanityNameQueryOptions(
  options: Parameters<typeof client.users.vanity_name.get>[0],
) {
  return {
    queryKey: getUsersVanityNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.vanity_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersVanityName<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.vanity_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.vanity_name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.vanity_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.vanity_name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersVanityNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.vanity_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersVanityNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.vanity_name.get({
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}', toValue(params), keyArgs] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params, options)),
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
      queryKey: computed(() => getUsersUserIdQueryKey(params, clientOptions)),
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

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdAssistantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/assistants', toValue(params)] as const
}

export function getUsersUserIdAssistantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdAssistantsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .assistants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdAssistants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdAssistantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdAssistantsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .assistants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdAssistantsMutationKey() {
  return ['users', '/users/{userId}/assistants', 'POST'] as const
}

export function getPostUsersUserIdAssistantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['assistants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['assistants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAssistantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).assistants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['assistants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['assistants']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdAssistantsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdAssistantsMutationKey() {
  return ['users', '/users/{userId}/assistants', 'DELETE'] as const
}

export function getDeleteUsersUserIdAssistantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAssistantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).assistants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['assistants']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdAssistantsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdAssistantsAssistantIdMutationKey() {
  return ['users', '/users/{userId}/assistants/{assistantId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdAssistantsAssistantIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['assistants']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAssistantsAssistantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .assistants(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdAssistantsAssistantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['assistants']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['assistants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['assistants']>['delete']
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
  const mutationDefaults = getDeleteUsersUserIdAssistantsAssistantIdMutationOptions<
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

export function getPutUsersUserIdEmailMutationKey() {
  return ['users', '/users/{userId}/email', 'PUT'] as const
}

export function getPutUsersUserIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['email']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdMeetingTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/meeting_templates', toValue(params)] as const
}

export function getUsersUserIdMeetingTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdMeetingTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .meeting_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdMeetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdMeetingTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdMeetingTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .meeting_templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdMeetingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/meetings', toValue(params), keyArgs] as const
}

export function getUsersUserIdMeetingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdMeetingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .meetings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdMeetings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdMeetingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdMeetingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .meetings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdMeetingsMutationKey() {
  return ['users', '/users/{userId}/meetings', 'POST'] as const
}

export function getPostUsersUserIdMeetingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['meetings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['meetings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdMeetingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).meetings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['meetings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['meetings']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdMeetingsMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdPacQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/pac', toValue(params)] as const
}

export function getUsersUserIdPacQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdPacQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .pac.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdPac<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdPacQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdPacQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .pac.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getUsersUserIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/permissions', toValue(params)] as const
}

export function getUsersUserIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdPictureMutationKey() {
  return ['users', '/users/{userId}/picture', 'POST'] as const
}

export function getPostUsersUserIdPictureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['picture']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['picture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPictureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).picture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPicture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['picture']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['picture']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPictureMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdPresenceStatusMutationKey() {
  return ['users', '/users/{userId}/presence_status', 'PUT'] as const
}

export function getPutUsersUserIdPresenceStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdPresenceStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).presence_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdPresenceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['presence_status']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdPresenceStatusMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/recordings', toValue(params), keyArgs] as const
}

export function getUsersUserIdRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdRecordingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .recordings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdSchedulersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/schedulers', toValue(params)] as const
}

export function getUsersUserIdSchedulersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdSchedulersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .schedulers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdSchedulers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdSchedulersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdSchedulersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .schedulers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdSchedulersMutationKey() {
  return ['users', '/users/{userId}/schedulers', 'DELETE'] as const
}

export function getDeleteUsersUserIdSchedulersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdSchedulersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).schedulers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdSchedulers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['schedulers']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdSchedulersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdSchedulersSchedulerIdMutationKey() {
  return ['users', '/users/{userId}/schedulers/{schedulerId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdSchedulersSchedulerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['schedulers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdSchedulersSchedulerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .schedulers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdSchedulersSchedulerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['schedulers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']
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
  const mutationDefaults = getDeleteUsersUserIdSchedulersSchedulerIdMutationOptions<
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

export function getUsersUserIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/settings', toValue(params), keyArgs] as const
}

export function getUsersUserIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchUsersUserIdSettingsMutationKey() {
  return ['users', '/users/{userId}/settings', 'PATCH'] as const
}

export function getPatchUsersUserIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getPostUsersUserIdSettingsVirtualBackgroundsMutationKey() {
  return ['users', '/users/{userId}/settings/virtual_backgrounds', 'POST'] as const
}

export function getPostUsersUserIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
    >['error'],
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
            Awaited<
              ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']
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
  const mutationDefaults = getPostUsersUserIdSettingsVirtualBackgroundsMutationOptions<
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

export function getDeleteUsersUserIdSettingsVirtualBackgroundsMutationKey() {
  return ['users', '/users/{userId}/settings/virtual_backgrounds', 'DELETE'] as const
}

export function getDeleteUsersUserIdSettingsVirtualBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdSettingsVirtualBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
    >['error'],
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
            Awaited<
              ReturnType<
                ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']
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
  const mutationDefaults = getDeleteUsersUserIdSettingsVirtualBackgroundsMutationOptions<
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

export function getPutUsersUserIdStatusMutationKey() {
  return ['users', '/users/{userId}/status', 'PUT'] as const
}

export function getPutUsersUserIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['status']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/token', toValue(params), keyArgs] as const
}

export function getUsersUserIdTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdTokenQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdTokenQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .token.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdTokenMutationKey() {
  return ['users', '/users/{userId}/token', 'DELETE'] as const
}

export function getDeleteUsersUserIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['token']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['token']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['token']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['token']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdTspQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/tsp', toValue(params)] as const
}

export function getUsersUserIdTspQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdTspQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tsp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdTsp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdTspQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdTspQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tsp.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdTspMutationKey() {
  return ['users', '/users/{userId}/tsp', 'POST'] as const
}

export function getPostUsersUserIdTspMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['tsp']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['tsp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdTspMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).tsp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdTsp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['tsp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tsp']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdTspMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdTspSettingsMutationKey() {
  return ['users', '/users/{userId}/tsp/settings', 'PATCH'] as const
}

export function getPatchUsersUserIdTspSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdTspSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).tsp.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdTspSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tsp']['settings']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdTspSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdTspTspIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
) {
  return ['users', '/users/{userId}/tsp/{tspId}', toValue(params), toValue(params2)] as const
}

export function getUsersUserIdTspTspIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdTspTspIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tsp(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdTspTspId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdTspTspIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdTspTspIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tsp(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdTspTspIdMutationKey() {
  return ['users', '/users/{userId}/tsp/{tspId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdTspTspIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdTspTspIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .tsp(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdTspTspIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchUsersUserIdTspTspIdMutationKey() {
  return ['users', '/users/{userId}/tsp/{tspId}', 'PATCH'] as const
}

export function getPatchUsersUserIdTspTspIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdTspTspIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .tsp(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tsp']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdTspTspIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getUsersUserIdWebinarTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/webinar_templates', toValue(params)] as const
}

export function getUsersUserIdWebinarTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdWebinarTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .webinar_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdWebinarTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdWebinarTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdWebinarTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .webinar_templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdWebinarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/webinars', toValue(params), keyArgs] as const
}

export function getUsersUserIdWebinarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdWebinarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .webinars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdWebinars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdWebinarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdWebinarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .webinars.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdWebinarsMutationKey() {
  return ['users', '/users/{userId}/webinars', 'POST'] as const
}

export function getPostUsersUserIdWebinarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['webinars']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['webinars']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdWebinarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).webinars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdWebinars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['webinars']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['webinars']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdWebinarsMutationOptions<TError, TOnMutateResult>(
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

export function getWebinarsWebinarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}', toValue(params), keyArgs] as const
}

export function getWebinarsWebinarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebinarsWebinarIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webinars>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebinarsWebinarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webinars>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebinarsWebinarIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebinarsWebinarIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}', 'PATCH'] as const
}

export function getPatchWebinarsWebinarIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebinarsWebinarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebinarsWebinarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebinarsWebinarIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebinarsWebinarIdBatchRegistrantsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/batch_registrants', 'POST'] as const
}

export function getPostWebinarsWebinarIdBatchRegistrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebinarsWebinarIdBatchRegistrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .batch_registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebinarsWebinarIdBatchRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['batch_registrants']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebinarsWebinarIdBatchRegistrantsMutationOptions<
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

export function getWebinarsWebinarIdPanelistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
) {
  return ['webinars', '/webinars/{webinarId}/panelists', toValue(params)] as const
}

export function getWebinarsWebinarIdPanelistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdPanelistsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .panelists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdPanelists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdPanelistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdPanelistsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .panelists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebinarsWebinarIdPanelistsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/panelists', 'POST'] as const
}

export function getPostWebinarsWebinarIdPanelistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebinarsWebinarIdPanelistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).panelists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['panelists']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebinarsWebinarIdPanelistsMutationOptions<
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

export function getDeleteWebinarsWebinarIdPanelistsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/panelists', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdPanelistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebinarsWebinarIdPanelistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).panelists.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['panelists']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebinarsWebinarIdPanelistsMutationOptions<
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

export function getDeleteWebinarsWebinarIdPanelistsPanelistIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}/panelists/{panelistId}', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdPanelistsPanelistIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['panelists']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebinarsWebinarIdPanelistsPanelistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .panelists(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebinarsWebinarIdPanelistsPanelistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['panelists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']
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
  const mutationDefaults = getDeleteWebinarsWebinarIdPanelistsPanelistIdMutationOptions<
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

export function getWebinarsWebinarIdPollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
) {
  return ['webinars', '/webinars/{webinarId}/polls', toValue(params)] as const
}

export function getWebinarsWebinarIdPollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdPollsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdPollsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .polls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebinarsWebinarIdPollsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/polls', 'POST'] as const
}

export function getPostWebinarsWebinarIdPollsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebinarsWebinarIdPollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['polls']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebinarsWebinarIdPollsMutationOptions<TError, TOnMutateResult>(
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

export function getWebinarsWebinarIdPollsPollIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
) {
  return [
    'webinars',
    '/webinars/{webinarId}/polls/{pollId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWebinarsWebinarIdPollsPollIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdPollsPollIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .polls(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdPollsPollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdPollsPollIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdPollsPollIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .polls(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebinarsWebinarIdPollsPollIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', 'PUT'] as const
}

export function getPutWebinarsWebinarIdPollsPollIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebinarsWebinarIdPollsPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .polls(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebinarsWebinarIdPollsPollIdMutationOptions<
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

export function getDeleteWebinarsWebinarIdPollsPollIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdPollsPollIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebinarsWebinarIdPollsPollIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .polls(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['polls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']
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
  const mutationDefaults = getDeleteWebinarsWebinarIdPollsPollIdMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}/registrants', toValue(params), keyArgs] as const
}

export function getWebinarsWebinarIdRegistrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdRegistrantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdRegistrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdRegistrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdRegistrantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .registrants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebinarsWebinarIdRegistrantsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/registrants', 'POST'] as const
}

export function getPostWebinarsWebinarIdRegistrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebinarsWebinarIdRegistrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebinarsWebinarIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['registrants']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebinarsWebinarIdRegistrantsMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
) {
  return ['webinars', '/webinars/{webinarId}/registrants/questions', toValue(params)] as const
}

export function getWebinarsWebinarIdRegistrantsQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdRegistrantsQuestionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdRegistrantsQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdRegistrantsQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdRegistrantsQuestionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .registrants.questions.get({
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

export function getPatchWebinarsWebinarIdRegistrantsQuestionsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/questions', 'PATCH'] as const
}

export function getPatchWebinarsWebinarIdRegistrantsQuestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.webinars>['registrants']['questions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebinarsWebinarIdRegistrantsQuestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebinarsWebinarIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.webinars>['registrants']['questions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webinars>['registrants']['questions']['patch']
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
  const mutationDefaults = getPatchWebinarsWebinarIdRegistrantsQuestionsMutationOptions<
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

export function getPutWebinarsWebinarIdRegistrantsStatusMutationKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/status', 'PUT'] as const
}

export function getPutWebinarsWebinarIdRegistrantsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebinarsWebinarIdRegistrantsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebinarsWebinarIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['registrants']['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.webinars>['registrants']['status']['put']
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
  const mutationDefaults = getPutWebinarsWebinarIdRegistrantsStatusMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['registrants']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webinars',
    '/webinars/{webinarId}/registrants/{registrantId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWebinarsWebinarIdRegistrantsRegistrantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['registrants']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdRegistrantsRegistrantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['registrants']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .registrants(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebinarsWebinarIdRegistrantsRegistrantIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}/registrants/{registrantId}', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdRegistrantsRegistrantIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['registrants']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebinarsWebinarIdRegistrantsRegistrantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .registrants(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebinarsWebinarIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.webinars>['registrants']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']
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
  const mutationDefaults = getDeleteWebinarsWebinarIdRegistrantsRegistrantIdMutationOptions<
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

export function getPutWebinarsWebinarIdStatusMutationKey() {
  return ['webinars', '/webinars/{webinarId}/status', 'PUT'] as const
}

export function getPutWebinarsWebinarIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webinars>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.webinars>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebinarsWebinarIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webinars(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebinarsWebinarIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webinars>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.webinars>['status']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebinarsWebinarIdStatusMutationOptions<TError, TOnMutateResult>(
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

export function getWebinarsWebinarIdTrackingSourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
) {
  return ['webinars', '/webinars/{webinarId}/tracking_sources', toValue(params)] as const
}

export function getWebinarsWebinarIdTrackingSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebinarsWebinarIdTrackingSourcesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webinars(toValue(params))
        .tracking_sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebinarsWebinarIdTrackingSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webinars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebinarsWebinarIdTrackingSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebinarsWebinarIdTrackingSourcesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webinars(toValue(params))
          .tracking_sources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
