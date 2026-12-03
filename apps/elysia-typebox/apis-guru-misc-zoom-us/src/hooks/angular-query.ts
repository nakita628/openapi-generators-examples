import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountsAccountIdBillingQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}/billing', params] as const
}

export function getAccountsAccountIdBillingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBillingQueryKey>
  >({
    queryKey: getAccountsAccountIdBillingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .billing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdBilling<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBillingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdBillingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).billing.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdBilling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdBillingMutationOptions<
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

export function getAccountsAccountIdBillingInvoicesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/billing/invoices', params, keyArgs] as const
}

export function getAccountsAccountIdBillingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBillingInvoicesQueryKey>
  >({
    queryKey: getAccountsAccountIdBillingInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .billing.invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdBillingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBillingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdBillingInvoicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey(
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

export function getAccountsAccountIdBillingInvoicesInvoiceIdQueryOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .billing.invoices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdBillingInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['billing']['invoices']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBillingInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['billing']['invoices']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdBillingInvoicesInvoiceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAccountsAccountIdLockSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/lock_settings', params, keyArgs] as const
}

export function getAccountsAccountIdLockSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdLockSettingsQueryKey>
  >({
    queryKey: getAccountsAccountIdLockSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .lock_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdLockSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdLockSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['lock_settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdLockSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).lock_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdLockSettingsMutationOptions<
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

export function getAccountsAccountIdManagedDomainsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/managed_domains', params] as const
}

export function getAccountsAccountIdManagedDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdManagedDomainsQueryKey>
  >({
    queryKey: getAccountsAccountIdManagedDomainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .managed_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdManagedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['managed_domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdManagedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['managed_domains']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdManagedDomainsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).options.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['options']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdOptionsMutationOptions<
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

export function getPutAccountsAccountIdOwnerMutationKey() {
  return ['accounts', '/accounts/{accountId}/owner', 'PUT'] as const
}

export function getPutAccountsAccountIdOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).owner.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIdOwner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['owner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIdOwnerMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).phone.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdPhoneSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdPhoneSettingsMutationOptions<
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

export function getPostAccountsAccountIdPhoneSetupMutationKey() {
  return ['accounts', '/accounts/{accountId}/phone/setup', 'POST'] as const
}

export function getPostAccountsAccountIdPhoneSetupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).phone.setup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdPhoneSetup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['phone']['setup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdPhoneSetupMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
        .accounts(params)
        .phone.sip_trunk.trunks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdPhoneSipTrunkTrunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdPhoneSipTrunkTrunksMutationOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>[0],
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
        .accounts(params)
        .phone.sip_trunk.trunks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkId<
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
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
            ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['phone']['sip_trunk']['trunks']>['patch']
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
    const mutationDefaults = getPatchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdMutationOptions<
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

export function getAccountsAccountIdPlansQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}/plans', params] as const
}

export function getAccountsAccountIdPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdPlansQueryKey>
  >({
    queryKey: getAccountsAccountIdPlansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdPlansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdPlansMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.addons.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIdPlansAddonsMutationOptions<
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

export function getPostAccountsAccountIdPlansAddonsMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/addons', 'POST'] as const
}

export function getPostAccountsAccountIdPlansAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdPlansAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdPlansAddonsMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.addons.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdPlansAddonsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['addons']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdPlansAddonsStatusMutationOptions<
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

export function getPutAccountsAccountIdPlansBaseMutationKey() {
  return ['accounts', '/accounts/{accountId}/plans/base', 'PUT'] as const
}

export function getPutAccountsAccountIdPlansBaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.base.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIdPlansBase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['base']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIdPlansBaseMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).plans.base.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdPlansBaseStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['plans']['base']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdPlansBaseStatusMutationOptions<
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

export function getAccountsAccountIdPlansUsageQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/plans/usage', params] as const
}

export function getAccountsAccountIdPlansUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdPlansUsageQueryKey>
  >({
    queryKey: getAccountsAccountIdPlansUsageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .plans.usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdPlansUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['plans']['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPlansUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['plans']['usage']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdPlansUsageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAccountsAccountIdRecordingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/recordings', params, keyArgs] as const
}

export function getAccountsAccountIdRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdRecordingsQueryKey>
  >({
    queryKey: getAccountsAccountIdRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['recordings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdRecordingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAccountsAccountIdSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/settings', params, keyArgs] as const
}

export function getAccountsAccountIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
  >({
    queryKey: getAccountsAccountIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdSettingsMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
        .accounts(params)
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
        .accounts(params)
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIdSettingsVirtualBackgroundsMutationOptions<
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

export function getAccountsAccountIdSipTrunkCalloutCountriesQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/callout_countries', params] as const
}

export function getAccountsAccountIdSipTrunkCalloutCountriesQueryOptions<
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
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSipTrunkCalloutCountriesQueryKey>
  >({
    queryKey: getAccountsAccountIdSipTrunkCalloutCountriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .sip_trunk.callout_countries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdSipTrunkCalloutCountries<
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
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSipTrunkCalloutCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSipTrunkCalloutCountriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
        .accounts(params)
        .sip_trunk.callout_countries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdSipTrunkCalloutCountries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdSipTrunkCalloutCountriesMutationOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']>[0],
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
        .accounts(params)
        .sip_trunk.callout_countries(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryId<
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
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['callout_countries']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdMutationOptions<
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

export function getAccountsAccountIdSipTrunkInternalNumbersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/sip_trunk/internal_numbers', params, keyArgs] as const
}

export function getAccountsAccountIdSipTrunkInternalNumbersQueryOptions<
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
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSipTrunkInternalNumbersQueryKey>
  >({
    queryKey: getAccountsAccountIdSipTrunkInternalNumbersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .sip_trunk.internal_numbers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdSipTrunkInternalNumbers<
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
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSipTrunkInternalNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSipTrunkInternalNumbersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
        .accounts(params)
        .sip_trunk.internal_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdSipTrunkInternalNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdSipTrunkInternalNumbersMutationOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>[0],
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
        .accounts(params)
        .sip_trunk.internal_numbers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdSipTrunkInternalNumbersNumberId<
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
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['sip_trunk']['internal_numbers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountsAccountIdSipTrunkInternalNumbersNumberIdMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).sip_trunk.numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdSipTrunkNumbersMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).sip_trunk.numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdSipTrunkNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['sip_trunk']['numbers']['delete']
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
    const mutationDefaults = getDeleteAccountsAccountIdSipTrunkNumbersMutationOptions<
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).sip_trunk.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdSipTrunkSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['sip_trunk']['settings']['patch']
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
    const mutationDefaults = getPatchAccountsAccountIdSipTrunkSettingsMutationOptions<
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

export function getAccountsAccountIdSipTrunkTrunksQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/sip_trunk/trunks', params] as const
}

export function getAccountsAccountIdSipTrunkTrunksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSipTrunkTrunksQueryKey>
  >({
    queryKey: getAccountsAccountIdSipTrunkTrunksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .sip_trunk.trunks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdSipTrunkTrunks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSipTrunkTrunksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSipTrunkTrunksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).sip_trunk.trunks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdSipTrunkTrunks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdSipTrunkTrunksMutationOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>[0],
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
        .accounts(params)
        .sip_trunk.trunks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdSipTrunkTrunksTrunkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['sip_trunk']['trunks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIdSipTrunkTrunksTrunkIdMutationOptions<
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

export function getAccountsAccountIdTrustedDomainsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/trusted_domains', params] as const
}

export function getAccountsAccountIdTrustedDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdTrustedDomainsQueryKey>
  >({
    queryKey: getAccountsAccountIdTrustedDomainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .trusted_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdTrustedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['trusted_domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdTrustedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['trusted_domains']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdTrustedDomainsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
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
        .accounts(params)
        .users(params2)
        .account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIdUsersUserIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['account']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIdUsersUserIdAccountMutationOptions<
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

export function getApiDownloadBillingInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.api.download.billing.invoices>[0],
) {
  return ['api', '/api/download/billing/invoices/{invoiceId}', params] as const
}

export function getApiDownloadBillingInvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.download.billing.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDownloadBillingInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getApiDownloadBillingInvoicesInvoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.download.billing
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDownloadBillingInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.download.billing.invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.download.billing.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDownloadBillingInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.download.billing.invoices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiDownloadBillingInvoicesInvoiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getArchiveFilesQueryKey(options?: Parameters<typeof client.archive_files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive_files', '/archive_files', keyArgs] as const
}

export function getArchiveFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive_files.get>>['error'], null>,
>(options?: Parameters<typeof client.archive_files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchiveFilesQueryKey>
  >({
    queryKey: getArchiveFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archive_files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectArchiveFiles<
  TData = Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive_files.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive_files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive_files.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArchiveFilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatChannelsChannelIdQueryKey(
  params: Parameters<typeof client.chat.channels>[0],
) {
  return ['chat', '/chat/channels/{channelId}', params] as const
}

export function getChatChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.channels>[0],
  options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatChannelsChannelIdQueryKey>
  >({
    queryKey: getChatChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.channels>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatChannelsChannelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.chat.channels>[0]) {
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
      const { data, error } = await client.chat.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.chat.channels>[0]) {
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
      const { data, error } = await client.chat.channels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchChatChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChatChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.chat.channels>[0]) {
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
      const { data, error } = await client.chat.channels(params).members.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatChannelsChannelIdMembersMeMutationOptions<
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
>(params: Parameters<typeof client.chat.channels>[0]) {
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
      const { data, error } = await client.chat.channels(params).members.me.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatChannelsChannelIdMembersMe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.chat.channels>['members']['me']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatChannelsChannelIdMembersMeMutationOptions<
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
  params: Parameters<typeof client.chat.channels>[0],
  params2: Parameters<ReturnType<typeof client.chat.channels>['members']>[0],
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
        .channels(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatChannelsChannelIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.channels>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.channels>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.channels>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatChannelsChannelIdMembersMemberIdMutationOptions<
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

export function getChatUsersMeContactsQueryKey(
  options?: Parameters<typeof client.chat.users.me.contacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts', keyArgs] as const
}

export function getChatUsersMeContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.chat.users.me.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersMeContactsQueryKey>
  >({
    queryKey: getChatUsersMeContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.users.me.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersMeContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.chat.users.me.contacts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatUsersMeContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.users.me.contacts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChatUsersMeContactsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatUsersMeContactsContactIdQueryKey(
  params: Parameters<typeof client.chat.users.me.contacts>[0],
  options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/me/contacts/{contactId}', params, keyArgs] as const
}

export function getChatUsersMeContactsContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users.me.contacts>[0],
  options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersMeContactsContactIdQueryKey>
  >({
    queryKey: getChatUsersMeContactsContactIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.users.me
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersMeContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.chat.users.me.contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat.users.me.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatUsersMeContactsContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users.me.contacts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatUsersMeContactsContactIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getChatUsersUserIdChannelsQueryKey(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/channels', params, keyArgs] as const
}

export function getChatUsersUserIdChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersUserIdChannelsQueryKey>
  >({
    queryKey: getChatUsersUserIdChannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat
        .users(params)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersUserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatUsersUserIdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users>['channels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatUsersUserIdChannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.chat.users>[0]) {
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
      const { data, error } = await client.chat.users(params).channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChatUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatUsersUserIdChannelsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChatUsersUserIdChannelsChannelIdQueryKey(
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
) {
  return ['chat', '/chat/users/{userId}/channels/{channelId}', params, params2] as const
}

export function getChatUsersUserIdChannelsChannelIdQueryOptions<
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersUserIdChannelsChannelIdQueryKey>
  >({
    queryKey: getChatUsersUserIdChannelsChannelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat
        .users(params)
        .channels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersUserIdChannelsChannelId<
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
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatUsersUserIdChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatUsersUserIdChannelsChannelIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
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
        .users(params)
        .channels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatUsersUserIdChannelsChannelIdMutationOptions<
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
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
      const { data, error } = await client.chat.users(params).channels(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchChatUsersUserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.chat.users>['channels']>['patch']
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
    const mutationDefaults = getPatchChatUsersUserIdChannelsChannelIdMutationOptions<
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

export function getChatUsersUserIdChannelsChannelIdMembersQueryKey(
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

export function getChatUsersUserIdChannelsChannelIdMembersQueryOptions<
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersUserIdChannelsChannelIdMembersQueryKey>
  >({
    queryKey: getChatUsersUserIdChannelsChannelIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat
        .users(params)
        .channels(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersUserIdChannelsChannelIdMembers<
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
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getChatUsersUserIdChannelsChannelIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatUsersUserIdChannelsChannelIdMembersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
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
        .users(params)
        .channels(params2)
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChatUsersUserIdChannelsChannelIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatUsersUserIdChannelsChannelIdMembersMutationOptions<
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']>[0],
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
        .users(params)
        .channels(params2)
        .members(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatUsersUserIdChannelsChannelIdMembersMemberId<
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
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['channels']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.chat.users>['channels']>['members']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteChatUsersUserIdChannelsChannelIdMembersMemberIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChatUsersUserIdMessagesQueryKey(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/users/{userId}/messages', params, keyArgs] as const
}

export function getChatUsersUserIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chat.users>[0],
  options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatUsersUserIdMessagesQueryKey>
  >({
    queryKey: getChatUsersUserIdMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat
        .users(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChatUsersUserIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatUsersUserIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chat.users>['messages']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChatUsersUserIdMessagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.chat.users>[0]) {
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
      const { data, error } = await client.chat.users(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChatUsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chat.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatUsersUserIdMessagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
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
      const { data, error } = await client.chat.users(params).messages(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['put']>>,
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChatUsersUserIdMessagesMessageIdMutationOptions<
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
  params: Parameters<typeof client.chat.users>[0],
  params2: Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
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
        .users(params)
        .messages(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChatUsersUserIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.chat.users>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.chat.users>[0],
  params2: () => Parameters<ReturnType<typeof client.chat.users>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatUsersUserIdMessagesMessageIdMutationOptions<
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

export function getContactsQueryKey(options: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.contacts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGroupsGroupIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{groupId}', params] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'PATCH'] as const
}

export function getPatchGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGroupsGroupIdLockSettingsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/lock_settings', params, keyArgs] as const
}

export function getGroupsGroupIdLockSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdLockSettingsQueryKey>
  >({
    queryKey: getGroupsGroupIdLockSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .lock_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsGroupIdLockSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdLockSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['lock_settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdLockSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).lock_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGroupsGroupIdLockSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['lock_settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsGroupIdLockSettingsMutationOptions<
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

export function getGroupsGroupIdMembersQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/members', params, keyArgs] as const
}

export function getGroupsGroupIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdMembersQueryKey>
  >({
    queryKey: getGroupsGroupIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsGroupIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['members']>[0],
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
      const { data, error } = await client.groups(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsGroupIdMembersMemberIdMutationOptions<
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
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['members']>[0],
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
      const { data, error } = await client.groups(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsGroupIdMembersMemberIdMutationOptions<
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

export function getGroupsGroupIdSettingsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/settings', params, keyArgs] as const
}

export function getGroupsGroupIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdSettingsQueryKey>
  >({
    queryKey: getGroupsGroupIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsGroupIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGroupsGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsGroupIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.groups>[0]) {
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
        .groups(params)
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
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
>(params: Parameters<typeof client.groups>[0]) {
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
        .groups(params)
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGroupsGroupIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsGroupIdSettingsVirtualBackgroundsMutationOptions<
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

export function getH323DevicesQueryKey(options?: Parameters<typeof client.h323.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['h323', '/h323/devices', keyArgs] as const
}

export function getH323DevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.h323.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getH323DevicesQueryKey>
  >({
    queryKey: getH323DevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.h323.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectH323Devices<
  TData = Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.h323.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getH323DevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.h323.devices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getH323DevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostH323Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.h323.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.h323.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.h323.devices.post>[0]
          options?: Parameters<typeof client.h323.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostH323DevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.h323.devices>[0]) {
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
      const { data, error } = await client.h323.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.h323.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteH323DevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.h323.devices>[0]) {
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
      const { data, error } = await client.h323.devices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchH323DevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.h323.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.h323.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchH323DevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostImChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.im.chat.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.im.chat.messages.post>[0]
          options?: Parameters<typeof client.im.chat.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImChatMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.im.chat.messages>[0]) {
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
      const { data, error } = await client.im.chat.messages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.chat.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutImChatMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.im.chat.messages>[0]) {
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
      const { data, error } = await client.im.chat.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteImChatMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.chat.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImChatMessagesMessageIdMutationOptions<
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

export function getImChatSessionsQueryKey(
  options: Parameters<typeof client.im.chat.sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions', keyArgs] as const
}

export function getImChatSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.sessions.get>>['error'], null>,
>(options: Parameters<typeof client.im.chat.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImChatSessionsQueryKey>
  >({
    queryKey: getImChatSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im.chat.sessions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectImChatSessions<
  TData = Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.chat.sessions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.im.chat.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImChatSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.im.chat.sessions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getImChatSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getImChatSessionsSessionIdQueryKey(
  params: Parameters<typeof client.im.chat.sessions>[0],
  options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/chat/sessions/{sessionId}', params, keyArgs] as const
}

export function getImChatSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.chat.sessions>[0],
  options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImChatSessionsSessionIdQueryKey>
  >({
    queryKey: getImChatSessionsSessionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im.chat
        .sessions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectImChatSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.im.chat.sessions>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.im.chat.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImChatSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.im.chat.sessions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getImChatSessionsSessionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getImGroupsQueryKey() {
  return ['im', '/im/groups'] as const
}

export function getImGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.im.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImGroupsQueryKey>
  >({
    queryKey: getImGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectImGroups<
  TData = Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.im.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.im.groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostImGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.im.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.im.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.im.groups.post>[0]
          options?: Parameters<typeof client.im.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getImGroupsGroupIdQueryKey(params: Parameters<typeof client.im.groups>[0]) {
  return ['im', '/im/groups/{groupId}', params] as const
}

export function getImGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImGroupsGroupIdQueryKey>
  >({
    queryKey: getImGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectImGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.im.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.groups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.im.groups>[0]) {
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
      const { data, error } = await client.im.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.im.groups>[0]) {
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
      const { data, error } = await client.im.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchImGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchImGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getImGroupsGroupIdMembersQueryKey(
  params: Parameters<typeof client.im.groups>[0],
  options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/groups/{groupId}/members', params, keyArgs] as const
}

export function getImGroupsGroupIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.groups>[0],
  options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImGroupsGroupIdMembersQueryKey>
  >({
    queryKey: getImGroupsGroupIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im
        .groups(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectImGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImGroupsGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.groups>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImGroupsGroupIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.im.groups>[0]) {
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
      const { data, error } = await client.im.groups(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostImGroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImGroupsGroupIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.im.groups>[0],
  params2: Parameters<ReturnType<typeof client.im.groups>['members']>[0],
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
      const { data, error } = await client.im.groups(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteImGroupsGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.im.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.im.groups>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.im.groups>['members']>['delete']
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
    const mutationDefaults = getDeleteImGroupsGroupIdMembersMemberIdMutationOptions<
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

export function injectPostImUsersMeChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.im.users.me.chat.messages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImUsersMeChatMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getImUsersUserIdChatMessagesQueryKey(
  params: Parameters<typeof client.im.users>[0],
  options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['im', '/im/users/{userId}/chat/messages', params, keyArgs] as const
}

export function getImUsersUserIdChatMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.im.users>[0],
  options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImUsersUserIdChatMessagesQueryKey>
  >({
    queryKey: getImUsersUserIdChatMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.im
        .users(params)
        .chat.messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectImUsersUserIdChatMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.im.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.im.users>['chat']['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImUsersUserIdChatMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.im.users>['chat']['messages']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImUsersUserIdChatMessagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.live_meetings>[0]) {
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
      const { data, error } = await client.live_meetings(params).events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchLiveMeetingsMeetingIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.live_meetings>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.live_meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchLiveMeetingsMeetingIdEventsMutationOptions<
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

export function getMeetingsMeetingIdQueryKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}', params, keyArgs] as const
}

export function getMeetingsMeetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdQueryKey>
  >({
    queryKey: getMeetingsMeetingIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeetingsMeetingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMeetingsMeetingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchMeetingsMeetingIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}', 'PATCH'] as const
}

export function getPatchMeetingsMeetingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMeetingsMeetingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).batch_polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMeetingsMeetingIdBatchPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['batch_polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeetingsMeetingIdBatchPollsMutationOptions<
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

export function getMeetingsMeetingIdInvitationQueryKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/invitation', params] as const
}

export function getMeetingsMeetingIdInvitationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdInvitationQueryKey>
  >({
    queryKey: getMeetingsMeetingIdInvitationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .invitation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdInvitation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['invitation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['invitation']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdInvitationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMeetingsMeetingIdLivestreamQueryKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/livestream', params] as const
}

export function getMeetingsMeetingIdLivestreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdLivestreamQueryKey>
  >({
    queryKey: getMeetingsMeetingIdLivestreamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .livestream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdLivestream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdLivestreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['livestream']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdLivestreamQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).livestream.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingIdLivestream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMeetingsMeetingIdLivestreamMutationOptions<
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).livestream.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingIdLivestreamStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['livestream']['status']['patch']>>,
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMeetingsMeetingIdLivestreamStatusMutationOptions<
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

export function getMeetingsMeetingIdPollsQueryKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}/polls', params] as const
}

export function getMeetingsMeetingIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdPollsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMeetingsMeetingIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeetingsMeetingIdPollsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMeetingsMeetingIdPollsPollIdQueryKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/polls/{pollId}', params, params2] as const
}

export function getMeetingsMeetingIdPollsPollIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdPollsPollIdQueryKey>
  >({
    queryKey: getMeetingsMeetingIdPollsPollIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .polls(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdPollsPollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdPollsPollIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['polls']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdPollsPollIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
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
      const { data, error } = await client.meetings(params).polls(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdPollsPollIdMutationOptions<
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
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['polls']>[0],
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
      const { data, error } = await client.meetings(params).polls(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMeetingsMeetingIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['polls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMeetingsMeetingIdPollsPollIdMutationOptions<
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

export function getMeetingsMeetingIdRecordingsQueryKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/recordings', params, keyArgs] as const
}

export function getMeetingsMeetingIdRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdRecordingsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRecordingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).recordings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMeetingsMeetingIdRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMeetingsMeetingIdRecordingsMutationOptions<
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

export function getMeetingsMeetingIdRecordingsRegistrantsQueryKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/recordings/registrants', params, keyArgs] as const
}

export function getMeetingsMeetingIdRecordingsRegistrantsQueryOptions<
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
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRecordingsRegistrantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .recordings.registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRecordingsRegistrants<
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
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['registrants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRecordingsRegistrantsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
        .meetings(params)
        .recordings.registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMeetingsMeetingIdRecordingsRegistrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeetingsMeetingIdRecordingsRegistrantsMutationOptions<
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

export function getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/recordings/registrants/questions', params] as const
}

export function getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryOptions<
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
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .recordings.registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRecordingsRegistrantsQuestions<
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
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.meetings>['recordings']['registrants']['questions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRecordingsRegistrantsQuestionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
        .meetings(params)
        .recordings.registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingIdRecordingsRegistrantsQuestions<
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
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMeetingsMeetingIdRecordingsRegistrantsQuestionsMutationOptions<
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
>(params: Parameters<typeof client.meetings>[0]) {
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
        .meetings(params)
        .recordings.registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdRecordingsRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdRecordingsRegistrantsStatusMutationOptions<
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

export function getMeetingsMeetingIdRecordingsSettingsQueryKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/recordings/settings', params] as const
}

export function getMeetingsMeetingIdRecordingsSettingsQueryOptions<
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
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdRecordingsSettingsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRecordingsSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .recordings.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRecordingsSettings<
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
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdRecordingsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRecordingsSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).recordings.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingIdRecordingsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meetings>['recordings']['settings']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.meetings>['recordings']['settings']['patch']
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
    const mutationDefaults = getPatchMeetingsMeetingIdRecordingsSettingsMutationOptions<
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

export function getPutMeetingsMeetingIdRecordingsStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/recordings/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdRecordingsStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).recordings.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdRecordingsStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['recordings']['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdRecordingsStatusMutationOptions<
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
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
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
        .meetings(params)
        .recordings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMeetingsMeetingIdRecordingsRecordingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMeetingsMeetingIdRecordingsRecordingIdMutationOptions<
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
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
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
        .meetings(params)
        .recordings(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdRecordingsRecordingIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['recordings']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['recordings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdRecordingsRecordingIdStatusMutationOptions<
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

export function getMeetingsMeetingIdRegistrantsQueryKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/registrants', params, keyArgs] as const
}

export function getMeetingsMeetingIdRegistrantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdRegistrantsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRegistrantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRegistrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdRegistrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRegistrantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMeetingsMeetingIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeetingsMeetingIdRegistrantsMutationOptions<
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

export function getMeetingsMeetingIdRegistrantsQuestionsQueryKey(
  params: Parameters<typeof client.meetings>[0],
) {
  return ['meetings', '/meetings/{meetingId}/registrants/questions', params] as const
}

export function getMeetingsMeetingIdRegistrantsQuestionsQueryOptions<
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
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdRegistrantsQuestionsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdRegistrantsQuestionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMeetingsMeetingIdRegistrantsQuestions<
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
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdRegistrantsQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['registrants']['questions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeetingsMeetingIdRegistrantsQuestionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.meetings>[0]) {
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
        .meetings(params)
        .registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMeetingsMeetingIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMeetingsMeetingIdRegistrantsQuestionsMutationOptions<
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
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdRegistrantsStatusMutationOptions<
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
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['registrants']>[0],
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
        .meetings(params)
        .registrants(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMeetingsMeetingIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.meetings>['registrants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMeetingsMeetingIdRegistrantsRegistrantIdMutationOptions<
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

export function getPutMeetingsMeetingIdStatusMutationKey() {
  return ['meetings', '/meetings/{meetingId}/status', 'PUT'] as const
}

export function getPutMeetingsMeetingIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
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
      const { data, error } = await client.meetings(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMeetingsMeetingIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meetings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMeetingsMeetingIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMetricsClientFeedbackQueryKey(
  options: Parameters<typeof client.metrics.client.feedback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback', keyArgs] as const
}

export function getMetricsClientFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.client.feedback.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.client.feedback.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsClientFeedbackQueryKey>
  >({
    queryKey: getMetricsClientFeedbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.client.feedback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsClientFeedback<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.client.feedback.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.client.feedback.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsClientFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.client.feedback.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsClientFeedbackQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsClientFeedbackFeedbackIdQueryKey(
  params: Parameters<typeof client.metrics.client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/feedback/{feedbackId}', params, keyArgs] as const
}

export function getMetricsClientFeedbackFeedbackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsClientFeedbackFeedbackIdQueryKey>
  >({
    queryKey: getMetricsClientFeedbackFeedbackIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.client
        .feedback(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsClientFeedbackFeedbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.client.feedback>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.client.feedback>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsClientFeedbackFeedbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.client.feedback>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsClientFeedbackFeedbackIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMetricsClientSatisfactionQueryKey(
  options?: Parameters<typeof client.metrics.client.satisfaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/client/satisfaction', keyArgs] as const
}

export function getMetricsClientSatisfactionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metrics.client.satisfaction.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsClientSatisfactionQueryKey>
  >({
    queryKey: getMetricsClientSatisfactionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.client.satisfaction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsClientSatisfaction<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.client.satisfaction.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsClientSatisfactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.client.satisfaction.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsClientSatisfactionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsCrcQueryKey(options: Parameters<typeof client.metrics.crc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/crc', keyArgs] as const
}

export function getMetricsCrcQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.crc.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.crc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCrcQueryKey>
  >({
    queryKey: getMetricsCrcQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.crc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsCrc<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.crc.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.crc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCrcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.crc.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsCrcQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsImQueryKey(options: Parameters<typeof client.metrics.im.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/im', keyArgs] as const
}

export function getMetricsImQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.im.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.im.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsImQueryKey>
  >({
    queryKey: getMetricsImQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.im.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsIm<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.im.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.im.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsImQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.im.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsImQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsIssuesZoomroomsQueryKey(
  options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms', keyArgs] as const
}

export function getMetricsIssuesZoomroomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsIssuesZoomroomsQueryKey>
  >({
    queryKey: getMetricsIssuesZoomroomsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.issues.zoomrooms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsIssuesZoomrooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.issues.zoomrooms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsIssuesZoomroomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.issues.zoomrooms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsIssuesZoomroomsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsIssuesZoomroomsZoomroomIdQueryKey(
  params: Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/issues/zoomrooms/{zoomroomId}', params, keyArgs] as const
}

export function getMetricsIssuesZoomroomsZoomroomIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsIssuesZoomroomsZoomroomIdQueryKey>
  >({
    queryKey: getMetricsIssuesZoomroomsZoomroomIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.issues
        .zoomrooms(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsIssuesZoomroomsZoomroomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.issues.zoomrooms>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsIssuesZoomroomsZoomroomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.metrics.issues.zoomrooms>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMetricsIssuesZoomroomsZoomroomIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMetricsMeetingsQueryKey(
  options: Parameters<typeof client.metrics.meetings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings', keyArgs] as const
}

export function getMetricsMeetingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.meetings.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.meetings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMeetingsQueryKey>
  >({
    queryKey: getMetricsMeetingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.meetings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetings<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.meetings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.meetings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMeetingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.meetings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsMeetingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsMeetingsMeetingIdQueryKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}', params, keyArgs] as const
}

export function getMetricsMeetingsMeetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMeetingsMeetingIdQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMeetingsMeetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMetricsMeetingsMeetingIdParticipantsQueryKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants', params, keyArgs] as const
}

export function getMetricsMeetingsMeetingIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdParticipantsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsMeetingsMeetingIdParticipantsQosQueryKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants/qos', params, keyArgs] as const
}

export function getMetricsMeetingsMeetingIdParticipantsQosQueryOptions<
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
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQosQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdParticipantsQosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .participants.qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingIdParticipantsQos<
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
  params: () => Parameters<typeof client.metrics.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsQosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['qos']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdParticipantsQosQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey(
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

export function getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryOptions<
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
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .participants.satisfaction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingIdParticipantsSatisfaction<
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
  params: () => Parameters<typeof client.metrics.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['satisfaction']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdParticipantsSatisfactionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsMeetingsMeetingIdParticipantsSharingQueryKey(
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/meetings/{meetingId}/participants/sharing', params, keyArgs] as const
}

export function getMetricsMeetingsMeetingIdParticipantsSharingQueryOptions<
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
  params: Parameters<typeof client.metrics.meetings>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSharingQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdParticipantsSharingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .participants.sharing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingIdParticipantsSharing<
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
  params: () => Parameters<typeof client.metrics.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsSharingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.meetings>['participants']['sharing']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdParticipantsSharingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey(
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

export function getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryOptions<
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
  params: Parameters<typeof client.metrics.meetings>[0],
  params2: Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey>
  >({
    queryKey: getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .meetings(params)
        .participants(params2)
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsMeetingsMeetingIdParticipantsParticipantIdQos<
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
  params: () => Parameters<typeof client.metrics.meetings>[0],
  params2: () => Parameters<ReturnType<typeof client.metrics.meetings>['participants']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.meetings>['participants']>['qos']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsMeetingsMeetingIdParticipantsParticipantIdQosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsWebinarsQueryKey(
  options: Parameters<typeof client.metrics.webinars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars', keyArgs] as const
}

export function getMetricsWebinarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.webinars.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.webinars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWebinarsQueryKey>
  >({
    queryKey: getMetricsWebinarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.webinars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinars<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.webinars.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.webinars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWebinarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.webinars.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsWebinarsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsWebinarsWebinarIdQueryKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}', params, keyArgs] as const
}

export function getMetricsWebinarsWebinarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWebinarsWebinarIdQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWebinarsWebinarIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMetricsWebinarsWebinarIdParticipantsQueryKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants', params, keyArgs] as const
}

export function getMetricsWebinarsWebinarIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdParticipantsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsWebinarsWebinarIdParticipantsQosQueryKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants/qos', params, keyArgs] as const
}

export function getMetricsWebinarsWebinarIdParticipantsQosQueryOptions<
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
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQosQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdParticipantsQosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .participants.qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarIdParticipantsQos<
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
  params: () => Parameters<typeof client.metrics.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsQosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['qos']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdParticipantsQosQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey(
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

export function getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryOptions<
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
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .participants.satisfaction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarIdParticipantsSatisfaction<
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
  params: () => Parameters<typeof client.metrics.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['satisfaction']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdParticipantsSatisfactionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsWebinarsWebinarIdParticipantsSharingQueryKey(
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/webinars/{webinarId}/participants/sharing', params, keyArgs] as const
}

export function getMetricsWebinarsWebinarIdParticipantsSharingQueryOptions<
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
  params: Parameters<typeof client.metrics.webinars>[0],
  options?: Parameters<
    ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSharingQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdParticipantsSharingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .participants.sharing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarIdParticipantsSharing<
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
  params: () => Parameters<typeof client.metrics.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsSharingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.metrics.webinars>['participants']['sharing']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdParticipantsSharingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey(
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

export function getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryOptions<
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
  params: Parameters<typeof client.metrics.webinars>[0],
  params2: Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey>
  >({
    queryKey: getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .webinars(params)
        .participants(params2)
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsWebinarsWebinarIdParticipantsParticipantIdQos<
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
  params: () => Parameters<typeof client.metrics.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.metrics.webinars>['participants']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.metrics.webinars>['participants']>['qos']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsWebinarsWebinarIdParticipantsParticipantIdQosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMetricsZoomroomsQueryKey(
  options?: Parameters<typeof client.metrics.zoomrooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms', keyArgs] as const
}

export function getMetricsZoomroomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.zoomrooms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsZoomroomsQueryKey>
  >({
    queryKey: getMetricsZoomroomsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.zoomrooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsZoomrooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.zoomrooms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsZoomroomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.zoomrooms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsZoomroomsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsZoomroomsIssuesQueryKey(
  options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/issues', keyArgs] as const
}

export function getMetricsZoomroomsIssuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsZoomroomsIssuesQueryKey>
  >({
    queryKey: getMetricsZoomroomsIssuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.zoomrooms.issues.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsZoomroomsIssues<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.zoomrooms.issues.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsZoomroomsIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.zoomrooms.issues.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsZoomroomsIssuesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getMetricsZoomroomsZoomroomIdQueryKey(
  params: Parameters<typeof client.metrics.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/zoomrooms/{zoomroomId}', params, keyArgs] as const
}

export function getMetricsZoomroomsZoomroomIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.zoomrooms>[0],
  options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsZoomroomsZoomroomIdQueryKey>
  >({
    queryKey: getMetricsZoomroomsZoomroomIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .zoomrooms(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMetricsZoomroomsZoomroomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.zoomrooms>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.zoomrooms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsZoomroomsZoomroomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.metrics.zoomrooms>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMetricsZoomroomsZoomroomIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastMeetingsMeetingIdFilesQueryKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/files', params] as const
}

export function getPastMeetingsMeetingIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastMeetingsMeetingIdFilesQueryKey>
  >({
    queryKey: getPastMeetingsMeetingIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_meetings(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastMeetingsMeetingIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_meetings>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastMeetingsMeetingIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['files']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastMeetingsMeetingIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastMeetingsMeetingIdInstancesQueryKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/instances', params] as const
}

export function getPastMeetingsMeetingIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastMeetingsMeetingIdInstancesQueryKey>
  >({
    queryKey: getPastMeetingsMeetingIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_meetings(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastMeetingsMeetingIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_meetings>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastMeetingsMeetingIdInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['instances']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastMeetingsMeetingIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastMeetingsMeetingIdPollsQueryKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingId}/polls', params] as const
}

export function getPastMeetingsMeetingIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastMeetingsMeetingIdPollsQueryKey>
  >({
    queryKey: getPastMeetingsMeetingIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_meetings(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_meetings>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastMeetingsMeetingIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastMeetingsMeetingIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastMeetingsMeetingUUIDQueryKey(
  params: Parameters<typeof client.past_meetings>[0],
) {
  return ['past_meetings', '/past_meetings/{meetingUUID}', params] as const
}

export function getPastMeetingsMeetingUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastMeetingsMeetingUUIDQueryKey>
  >({
    queryKey: getPastMeetingsMeetingUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_meetings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastMeetingsMeetingUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastMeetingsMeetingUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastMeetingsMeetingUUIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastMeetingsMeetingUUIDParticipantsQueryKey(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_meetings', '/past_meetings/{meetingUUID}/participants', params, keyArgs] as const
}

export function getPastMeetingsMeetingUUIDParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_meetings>[0],
  options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastMeetingsMeetingUUIDParticipantsQueryKey>
  >({
    queryKey: getPastMeetingsMeetingUUIDParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_meetings(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastMeetingsMeetingUUIDParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_meetings>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastMeetingsMeetingUUIDParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_meetings>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastMeetingsMeetingUUIDParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarUUIDAbsenteesQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_webinars', '/past_webinars/{WebinarUUID}/absentees', params, keyArgs] as const
}

export function getPastWebinarsWebinarUUIDAbsenteesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarUUIDAbsenteesQueryKey>
  >({
    queryKey: getPastWebinarsWebinarUUIDAbsenteesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .absentees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarUUIDAbsentees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['absentees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarUUIDAbsenteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['absentees']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarUUIDAbsenteesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarIdFilesQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/files', params] as const
}

export function getPastWebinarsWebinarIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarIdFilesQueryKey>
  >({
    queryKey: getPastWebinarsWebinarIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['files']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarIdInstancesQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/instances', params] as const
}

export function getPastWebinarsWebinarIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarIdInstancesQueryKey>
  >({
    queryKey: getPastWebinarsWebinarIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarIdInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['instances']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarIdParticipantsQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['past_webinars', '/past_webinars/{webinarId}/participants', params, keyArgs] as const
}

export function getPastWebinarsWebinarIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarIdParticipantsQueryKey>
  >({
    queryKey: getPastWebinarsWebinarIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarIdPollsQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/polls', params] as const
}

export function getPastWebinarsWebinarIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarIdPollsQueryKey>
  >({
    queryKey: getPastWebinarsWebinarIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPastWebinarsWebinarIdQaQueryKey(
  params: Parameters<typeof client.past_webinars>[0],
) {
  return ['past_webinars', '/past_webinars/{webinarId}/qa', params] as const
}

export function getPastWebinarsWebinarIdQaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.past_webinars>[0],
  options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPastWebinarsWebinarIdQaQueryKey>
  >({
    queryKey: getPastWebinarsWebinarIdQaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .past_webinars(params)
        .qa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPastWebinarsWebinarIdQa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.past_webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.past_webinars>['qa']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPastWebinarsWebinarIdQaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.past_webinars>['qa']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPastWebinarsWebinarIdQaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostPhoneAutoReceptionists<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.auto_receptionists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneAutoReceptionistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.phone.auto_receptionists>[0]) {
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
      const { data, error } = await client.phone.auto_receptionists(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneAutoReceptionistsAutoReceptionistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.auto_receptionists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.auto_receptionists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneAutoReceptionistsAutoReceptionistIdMutationOptions<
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
>(params: Parameters<typeof client.phone.auto_receptionists>[0]) {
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
        .auto_receptionists(params)
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.auto_receptionists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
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
>(params: Parameters<typeof client.phone.auto_receptionists>[0]) {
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
        .auto_receptionists(params)
        .phone_numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.auto_receptionists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersMutationOptions<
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
  params: Parameters<typeof client.phone.auto_receptionists>[0],
  params2: Parameters<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>[0],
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
        .auto_receptionists(params)
        .phone_numbers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId<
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
  params: () => Parameters<typeof client.phone.auto_receptionists>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.auto_receptionists>['phone_numbers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneBlockedListQueryKey(
  options?: Parameters<typeof client.phone.blocked_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/blocked_list', keyArgs] as const
}

export function getPhoneBlockedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.blocked_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.blocked_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneBlockedListQueryKey>
  >({
    queryKey: getPhoneBlockedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.blocked_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneBlockedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.blocked_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.blocked_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneBlockedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.blocked_list.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneBlockedListQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneBlockedList<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.blocked_list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneBlockedListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneBlockedListBlockedListIdQueryKey(
  params: Parameters<typeof client.phone.blocked_list>[0],
) {
  return ['phone', '/phone/blocked_list/{blockedListId}', params] as const
}

export function getPhoneBlockedListBlockedListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.blocked_list>[0],
  options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneBlockedListBlockedListIdQueryKey>
  >({
    queryKey: getPhoneBlockedListBlockedListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .blocked_list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneBlockedListBlockedListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.blocked_list>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneBlockedListBlockedListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.blocked_list>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneBlockedListBlockedListIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.blocked_list>[0]) {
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
      const { data, error } = await client.phone.blocked_list(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.blocked_list>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneBlockedListBlockedListIdMutationOptions<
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

export function getPatchPhoneBlockedListBlockedListIdMutationKey() {
  return ['phone', '/phone/blocked_list/{blockedListId}', 'PATCH'] as const
}

export function getPatchPhoneBlockedListBlockedListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.blocked_list>[0]) {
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
      const { data, error } = await client.phone.blocked_list(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneBlockedListBlockedListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.blocked_list>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.blocked_list>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneBlockedListBlockedListIdMutationOptions<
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

export function injectPostPhoneByocNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.byoc_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneByocNumbersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneCallLogsQueryKey(
  options?: Parameters<typeof client.phone.call_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_logs', keyArgs] as const
}

export function getPhoneCallLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.call_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCallLogsQueryKey>
  >({
    queryKey: getPhoneCallLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.call_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCallLogs<
  TData = Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.call_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCallLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.call_logs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneCallLogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneCallQueuesQueryKey(
  options?: Parameters<typeof client.phone.call_queues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues', keyArgs] as const
}

export function getPhoneCallQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.call_queues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.call_queues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCallQueuesQueryKey>
  >({
    queryKey: getPhoneCallQueuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.call_queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCallQueues<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.call_queues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.call_queues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCallQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.call_queues.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneCallQueuesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneCallQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.call_queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.phone.call_queues.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.phone.call_queues.post>[0]
          options?: Parameters<typeof client.phone.call_queues.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneCallQueuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneCallQueuesCallQueueIdQueryKey(
  params: Parameters<typeof client.phone.call_queues>[0],
) {
  return ['phone', '/phone/call_queues/{callQueueId}', params] as const
}

export function getPhoneCallQueuesCallQueueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCallQueuesCallQueueIdQueryKey>
  >({
    queryKey: getPhoneCallQueuesCallQueueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .call_queues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCallQueuesCallQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCallQueuesCallQueueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneCallQueuesCallQueueIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
      const { data, error } = await client.phone.call_queues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMutationOptions<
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

export function getPatchPhoneCallQueuesCallQueueIdMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}', 'PATCH'] as const
}

export function getPatchPhoneCallQueuesCallQueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
      const { data, error } = await client.phone.call_queues(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneCallQueuesCallQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneCallQueuesCallQueueIdMutationOptions<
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

export function getPutPhoneCallQueuesCallQueueIdManagerMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/manager', 'PUT'] as const
}

export function getPutPhoneCallQueuesCallQueueIdManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
      const { data, error } = await client.phone.call_queues(params).manager.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPhoneCallQueuesCallQueueIdManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPhoneCallQueuesCallQueueIdManagerMutationOptions<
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

export function getPostPhoneCallQueuesCallQueueIdMembersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'POST'] as const
}

export function getPostPhoneCallQueuesCallQueueIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
      const { data, error } = await client.phone.call_queues(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneCallQueuesCallQueueIdMembersMutationOptions<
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

export function getDeletePhoneCallQueuesCallQueueIdMembersMutationKey() {
  return ['phone', '/phone/call_queues/{callQueueId}/members', 'DELETE'] as const
}

export function getDeletePhoneCallQueuesCallQueueIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
      const { data, error } = await client.phone.call_queues(params).members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCallQueuesCallQueueIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMembersMutationOptions<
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
  params: Parameters<typeof client.phone.call_queues>[0],
  params2: Parameters<ReturnType<typeof client.phone.call_queues>['members']>[0],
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
        .call_queues(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCallQueuesCallQueueIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.call_queues>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdMembersMemberIdMutationOptions<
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
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
        .call_queues(params)
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.phone.call_queues>['phone_numbers']['post']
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
    const mutationDefaults = getPostPhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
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
>(params: Parameters<typeof client.phone.call_queues>[0]) {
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
        .call_queues(params)
        .phone_numbers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCallQueuesCallQueueIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneCallQueuesCallQueueIdPhoneNumbersMutationOptions<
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
  params: Parameters<typeof client.phone.call_queues>[0],
  params2: Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']>[0],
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
        .call_queues(params)
        .phone_numbers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.call_queues>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.call_queues>['phone_numbers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneCallQueuesCallQueueIdRecordingsQueryKey(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/call_queues/{callQueueId}/recordings', params, keyArgs] as const
}

export function getPhoneCallQueuesCallQueueIdRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.call_queues>[0],
  options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCallQueuesCallQueueIdRecordingsQueryKey>
  >({
    queryKey: getPhoneCallQueuesCallQueueIdRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .call_queues(params)
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCallQueuesCallQueueIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.call_queues>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.call_queues>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCallQueuesCallQueueIdRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.call_queues>['recordings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneCallQueuesCallQueueIdRecordingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPhoneCallingPlansQueryKey() {
  return ['phone', '/phone/calling_plans'] as const
}

export function getPhoneCallingPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.calling_plans.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.calling_plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.calling_plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCallingPlansQueryKey>
  >({
    queryKey: getPhoneCallingPlansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.calling_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCallingPlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.calling_plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.calling_plans.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCallingPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.calling_plans.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneCallingPlansQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneCommonAreaPhonesQueryKey(
  options?: Parameters<typeof client.phone.common_area_phones.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/common_area_phones', keyArgs] as const
}

export function getPhoneCommonAreaPhonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.common_area_phones.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCommonAreaPhonesQueryKey>
  >({
    queryKey: getPhoneCommonAreaPhonesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.common_area_phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCommonAreaPhones<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.common_area_phones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCommonAreaPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.common_area_phones.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneCommonAreaPhonesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneCommonAreaPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.common_area_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneCommonAreaPhonesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey(
  params: Parameters<typeof client.phone.common_area_phones>[0],
) {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', params] as const
}

export function getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.common_area_phones>[0],
  options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey>
  >({
    queryKey: getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .common_area_phones(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneCommonAreaPhonesCommonAreaPhoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.common_area_phones>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.common_area_phones>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneCommonAreaPhonesCommonAreaPhoneIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.common_area_phones>[0]) {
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
      const { data, error } = await client.phone.common_area_phones(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.common_area_phones>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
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

export function getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationKey() {
  return ['phone', '/phone/common_area_phones/{commonAreaPhoneId}', 'PATCH'] as const
}

export function getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.common_area_phones>[0]) {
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
      const { data, error } = await client.phone.common_area_phones(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneCommonAreaPhonesCommonAreaPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.common_area_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.common_area_phones>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneCommonAreaPhonesCommonAreaPhoneIdMutationOptions<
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

export function injectPutPhoneCompanyNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.company_number.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPhoneCompanyNumberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneDevicesQueryKey(options: Parameters<typeof client.phone.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/devices', keyArgs] as const
}

export function getPhoneDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.get>>['error'], null>,
>(options: Parameters<typeof client.phone.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneDevicesQueryKey>
  >({
    queryKey: getPhoneDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.devices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneDevices<
  TData = Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone.devices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPhoneDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.phone.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.phone.devices.post>[0]
          options?: Parameters<typeof client.phone.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneDevicesDeviceIdQueryKey(
  params: Parameters<typeof client.phone.devices>[0],
) {
  return ['phone', '/phone/devices/{deviceId}', params] as const
}

export function getPhoneDevicesDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.devices>[0],
  options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneDevicesDeviceIdQueryKey>
  >({
    queryKey: getPhoneDevicesDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneDevicesDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.devices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneDevicesDeviceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.devices>[0]) {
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
      const { data, error } = await client.phone.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.phone.devices>[0]) {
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
      const { data, error } = await client.phone.devices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneMetricsCallLogsQueryKey(
  options?: Parameters<typeof client.phone.metrics.call_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/metrics/call_logs', keyArgs] as const
}

export function getPhoneMetricsCallLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.metrics.call_logs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneMetricsCallLogsQueryKey>
  >({
    queryKey: getPhoneMetricsCallLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.metrics.call_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneMetricsCallLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.metrics.call_logs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneMetricsCallLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.metrics.call_logs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneMetricsCallLogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneMetricsCallLogsCallIdQosQueryKey(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
) {
  return ['phone', '/phone/metrics/call_logs/{callId}/qos', params] as const
}

export function getPhoneMetricsCallLogsCallIdQosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneMetricsCallLogsCallIdQosQueryKey>
  >({
    queryKey: getPhoneMetricsCallLogsCallIdQosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.metrics
        .call_logs(params)
        .qos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneMetricsCallLogsCallIdQos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneMetricsCallLogsCallIdQosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['qos']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneMetricsCallLogsCallIdQosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPhoneMetricsCallLogsCallIdQueryKey(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
) {
  return ['phone', '/phone/metrics/call_logs/{call_id}', params] as const
}

export function getPhoneMetricsCallLogsCallIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneMetricsCallLogsCallIdQueryKey>
  >({
    queryKey: getPhoneMetricsCallLogsCallIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.metrics
        .call_logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneMetricsCallLogsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.metrics.call_logs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.metrics.call_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneMetricsCallLogsCallIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.metrics.call_logs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneMetricsCallLogsCallIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPhoneNumbersQueryKey(options?: Parameters<typeof client.phone.numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersQueryKey>
  >({
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.numbers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneNumbersNumberIdQueryKey(
  params: Parameters<typeof client.phone.numbers>[0],
) {
  return ['phone', '/phone/numbers/{numberId}', params] as const
}

export function getPhoneNumbersNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.numbers>[0],
  options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersNumberIdQueryKey>
  >({
    queryKey: getPhoneNumbersNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .numbers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneNumbersNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.numbers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.numbers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumbersNumberIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.numbers>[0]) {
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
      const { data, error } = await client.phone.numbers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneNumbersNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.numbers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneNumbersNumberIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneRecordingsQueryKey(
  options?: Parameters<typeof client.phone.recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/recordings', keyArgs] as const
}

export function getPhoneRecordingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.recordings.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.recordings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneRecordingsQueryKey>
  >({
    queryKey: getPhoneRecordingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneRecordings<
  TData = Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.recordings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.recordings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.recordings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneRecordingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneReportsOperationlogsQueryKey(
  options?: Parameters<typeof client.phone.reports.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/reports/operationlogs', keyArgs] as const
}

export function getPhoneReportsOperationlogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.phone.reports.operationlogs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneReportsOperationlogsQueryKey>
  >({
    queryKey: getPhoneReportsOperationlogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.reports.operationlogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneReportsOperationlogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.reports.operationlogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneReportsOperationlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.reports.operationlogs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneReportsOperationlogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneSettingTemplatesQueryKey(
  options?: Parameters<typeof client.phone.setting_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates', keyArgs] as const
}

export function getPhoneSettingTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.setting_templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSettingTemplatesQueryKey>
  >({
    queryKey: getPhoneSettingTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.setting_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSettingTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.setting_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSettingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.setting_templates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneSettingTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneSettingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.setting_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneSettingTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneSettingTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/setting_templates/{templateId}', params, keyArgs] as const
}

export function getPhoneSettingTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.setting_templates>[0],
  options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSettingTemplatesTemplateIdQueryKey>
  >({
    queryKey: getPhoneSettingTemplatesTemplateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .setting_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSettingTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.setting_templates>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSettingTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.setting_templates>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneSettingTemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.setting_templates>[0]) {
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
      const { data, error } = await client.phone.setting_templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneSettingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.setting_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.setting_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneSettingTemplatesTemplateIdMutationOptions<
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

export function getPhoneSharedLineGroupsQueryKey(
  options?: Parameters<typeof client.phone.shared_line_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/shared_line_groups', keyArgs] as const
}

export function getPhoneSharedLineGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.shared_line_groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSharedLineGroupsQueryKey>
  >({
    queryKey: getPhoneSharedLineGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.shared_line_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSharedLineGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.shared_line_groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSharedLineGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.shared_line_groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneSharedLineGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneSharedLineGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.shared_line_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneSharedLineGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneSharedLineGroupsSharedLineGroupIdQueryKey(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
) {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', params] as const
}

export function getPhoneSharedLineGroupsSharedLineGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSharedLineGroupsSharedLineGroupIdQueryKey>
  >({
    queryKey: getPhoneSharedLineGroupsSharedLineGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .shared_line_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSharedLineGroupsSharedLineGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSharedLineGroupsSharedLineGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.shared_line_groups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneSharedLineGroupsSharedLineGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.shared_line_groups>[0]) {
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
      const { data, error } = await client.phone.shared_line_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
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

export function getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationKey() {
  return ['phone', '/phone/shared_line_groups/{sharedLineGroupId}', 'PATCH'] as const
}

export function getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.shared_line_groups>[0]) {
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
      const { data, error } = await client.phone.shared_line_groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneSharedLineGroupsSharedLineGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.shared_line_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneSharedLineGroupsSharedLineGroupIdMutationOptions<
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
>(params: Parameters<typeof client.phone.shared_line_groups>[0]) {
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
        .shared_line_groups(params)
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.phone.shared_line_groups>['members']['post']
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
    const mutationDefaults = getPostPhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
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
>(params: Parameters<typeof client.phone.shared_line_groups>[0]) {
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
        .shared_line_groups(params)
        .members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneSharedLineGroupsSharedLineGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMutationOptions<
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
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  params2: Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']>[0],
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
        .shared_line_groups(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId<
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
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.shared_line_groups>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdMutationOptions<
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
>(params: Parameters<typeof client.phone.shared_line_groups>[0]) {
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
        .shared_line_groups(params)
        .phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersMutationOptions<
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
  params: Parameters<typeof client.phone.shared_line_groups>[0],
  params2: Parameters<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>[0],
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
        .shared_line_groups(params)
        .phone_numbers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId<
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
  params: () => Parameters<typeof client.phone.shared_line_groups>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.shared_line_groups>['phone_numbers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneSipTrunkTrunksQueryKey(
  options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sip_trunk/trunks', keyArgs] as const
}

export function getPhoneSipTrunkTrunksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSipTrunkTrunksQueryKey>
  >({
    queryKey: getPhoneSipTrunkTrunksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.sip_trunk.trunks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSipTrunkTrunks<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone.sip_trunk.trunks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSipTrunkTrunksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.sip_trunk.trunks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneSipTrunkTrunksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneSitesQueryKey(options?: Parameters<typeof client.phone.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/sites', keyArgs] as const
}

export function getPhoneSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSitesQueryKey>
  >({
    queryKey: getPhoneSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSites<
  TData = Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.sites.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneSitesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPhoneSites<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.phone.sites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.phone.sites.post>[0]
          options?: Parameters<typeof client.phone.sites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneSitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneSitesSiteIdQueryKey(params: Parameters<typeof client.phone.sites>[0]) {
  return ['phone', '/phone/sites/{siteId}', params] as const
}

export function getPhoneSitesSiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.sites>[0],
  options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneSitesSiteIdQueryKey>
  >({
    queryKey: getPhoneSitesSiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.sites>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.sites>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneSitesSiteIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.phone.sites>[0]) {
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
      const { data, error } = await client.phone.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.sites>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneSitesSiteIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.phone.sites>[0]) {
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
      const { data, error } = await client.phone.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.sites>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneSitesSiteIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneUsersQueryKey(options?: Parameters<typeof client.phone.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users', keyArgs] as const
}

export function getPhoneUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.users.get>>['error'], null>,
>(options?: Parameters<typeof client.phone.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersQueryKey>
  >({
    queryKey: getPhoneUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsers<
  TData = Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPhoneUsersUserIdQueryKey(params: Parameters<typeof client.phone.users>[0]) {
  return ['phone', '/phone/users/{userId}', params] as const
}

export function getPhoneUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersUserIdQueryKey>
  >({
    queryKey: getPhoneUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.phone.users>[0]) {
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
      const { data, error } = await client.phone.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneUsersUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPhoneUsersUserIdCallLogsQueryKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/call_logs', params, keyArgs] as const
}

export function getPhoneUsersUserIdCallLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersUserIdCallLogsQueryKey>
  >({
    queryKey: getPhoneUsersUserIdCallLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .users(params)
        .call_logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsersUserIdCallLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.users>['call_logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersUserIdCallLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['call_logs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPhoneUsersUserIdCallLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['call_logs']>[0],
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
        .users(params)
        .call_logs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneUsersUserIdCallLogsCallLogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['call_logs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['call_logs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneUsersUserIdCallLogsCallLogIdMutationOptions<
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

export function getPostPhoneUsersUserIdCallingPlansMutationKey() {
  return ['phone', '/phone/users/{userId}/calling_plans', 'POST'] as const
}

export function getPostPhoneUsersUserIdCallingPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.users>[0]) {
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
      const { data, error } = await client.phone.users(params).calling_plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneUsersUserIdCallingPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneUsersUserIdCallingPlansMutationOptions<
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['calling_plans']>[0],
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
        .users(params)
        .calling_plans(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneUsersUserIdCallingPlansType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['calling_plans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['calling_plans']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneUsersUserIdCallingPlansTypeMutationOptions<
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

export function getPostPhoneUsersUserIdPhoneNumbersMutationKey() {
  return ['phone', '/phone/users/{userId}/phone_numbers', 'POST'] as const
}

export function getPostPhoneUsersUserIdPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone.users>[0]) {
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
      const { data, error } = await client.phone.users(params).phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneUsersUserIdPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneUsersUserIdPhoneNumbersMutationOptions<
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['phone_numbers']>[0],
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
        .users(params)
        .phone_numbers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneUsersUserIdPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['phone_numbers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['phone_numbers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneUsersUserIdPhoneNumbersPhoneNumberIdMutationOptions<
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

export function getPhoneUsersUserIdRecordingsQueryKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/recordings', params, keyArgs] as const
}

export function getPhoneUsersUserIdRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersUserIdRecordingsQueryKey>
  >({
    queryKey: getPhoneUsersUserIdRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .users(params)
        .recordings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsersUserIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.users>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersUserIdRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['recordings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPhoneUsersUserIdRecordingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPhoneUsersUserIdSettingsQueryKey(
  params: Parameters<typeof client.phone.users>[0],
) {
  return ['phone', '/phone/users/{userId}/settings', params] as const
}

export function getPhoneUsersUserIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersUserIdSettingsQueryKey>
  >({
    queryKey: getPhoneUsersUserIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .users(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.users>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersUserIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone.users>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneUsersUserIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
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
      const { data, error } = await client.phone.users(params).settings(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.phone.users>['settings']>['post']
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
    const mutationDefaults = getPostPhoneUsersUserIdSettingsSettingTypeMutationOptions<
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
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
        .users(params)
        .settings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneUsersUserIdSettingsSettingTypeMutationOptions<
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
  params: Parameters<typeof client.phone.users>[0],
  params2: Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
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
        .users(params)
        .settings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPhoneUsersUserIdSettingsSettingType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phone.users>['settings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  params2: () => Parameters<ReturnType<typeof client.phone.users>['settings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneUsersUserIdSettingsSettingTypeMutationOptions<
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

export function getPhoneUsersUserIdVoiceMailsQueryKey(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone', '/phone/users/{userId}/voice_mails', params, keyArgs] as const
}

export function getPhoneUsersUserIdVoiceMailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone.users>[0],
  options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneUsersUserIdVoiceMailsQueryKey>
  >({
    queryKey: getPhoneUsersUserIdVoiceMailsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone
        .users(params)
        .voice_mails.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPhoneUsersUserIdVoiceMails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone.users>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone.users>['voice_mails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneUsersUserIdVoiceMailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.phone.users>['voice_mails']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPhoneUsersUserIdVoiceMailsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.phone.voice_mails>[0]) {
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
      const { data, error } = await client.phone.voice_mails(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePhoneVoiceMailsVoicemailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone.voice_mails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone.voice_mails>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneVoiceMailsVoicemailIdMutationOptions<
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

export function getReportActivitiesQueryKey(
  options?: Parameters<typeof client.report.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/activities', keyArgs] as const
}

export function getReportActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.report.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportActivitiesQueryKey>
  >({
    queryKey: getReportActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.activities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportCloudRecordingQueryKey(
  options: Parameters<typeof client.report.cloud_recording.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/cloud_recording', keyArgs] as const
}

export function getReportCloudRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.cloud_recording.get>>['error'], null>,
>(options: Parameters<typeof client.report.cloud_recording.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.cloud_recording.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportCloudRecordingQueryKey>
  >({
    queryKey: getReportCloudRecordingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.cloud_recording.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportCloudRecording<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.cloud_recording.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.cloud_recording.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportCloudRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.cloud_recording.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportCloudRecordingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportDailyQueryKey(options?: Parameters<typeof client.report.daily.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/daily', keyArgs] as const
}

export function getReportDailyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.daily.get>>['error'], null>,
>(options?: Parameters<typeof client.report.daily.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportDailyQueryKey>
  >({
    queryKey: getReportDailyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportDaily<
  TData = Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.daily.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.daily.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.daily.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportDailyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportMeetingsMeetingIdQueryKey(
  params: Parameters<typeof client.report.meetings>[0],
) {
  return ['report', '/report/meetings/{meetingId}', params] as const
}

export function getReportMeetingsMeetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportMeetingsMeetingIdQueryKey>
  >({
    queryKey: getReportMeetingsMeetingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .meetings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportMeetingsMeetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportMeetingsMeetingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportMeetingsMeetingIdParticipantsQueryKey(
  params: Parameters<typeof client.report.meetings>[0],
  options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/meetings/{meetingId}/participants', params, keyArgs] as const
}

export function getReportMeetingsMeetingIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportMeetingsMeetingIdParticipantsQueryKey>
  >({
    queryKey: getReportMeetingsMeetingIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .meetings(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportMeetingsMeetingIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.meetings>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportMeetingsMeetingIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportMeetingsMeetingIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportMeetingsMeetingIdPollsQueryKey(
  params: Parameters<typeof client.report.meetings>[0],
) {
  return ['report', '/report/meetings/{meetingId}/polls', params] as const
}

export function getReportMeetingsMeetingIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.meetings>[0],
  options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportMeetingsMeetingIdPollsQueryKey>
  >({
    queryKey: getReportMeetingsMeetingIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .meetings(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportMeetingsMeetingIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.meetings>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.meetings>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportMeetingsMeetingIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.meetings>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportMeetingsMeetingIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportOperationlogsQueryKey(
  options: Parameters<typeof client.report.operationlogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/operationlogs', keyArgs] as const
}

export function getReportOperationlogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.operationlogs.get>>['error'], null>,
>(options: Parameters<typeof client.report.operationlogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.operationlogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportOperationlogsQueryKey>
  >({
    queryKey: getReportOperationlogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.operationlogs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportOperationlogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.operationlogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.operationlogs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.operationlogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportOperationlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.operationlogs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportOperationlogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportTelephoneQueryKey(
  options: Parameters<typeof client.report.telephone.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/telephone', keyArgs] as const
}

export function getReportTelephoneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.telephone.get>>['error'], null>,
>(options: Parameters<typeof client.report.telephone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportTelephoneQueryKey>
  >({
    queryKey: getReportTelephoneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.telephone.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportTelephone<
  TData = Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.telephone.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.telephone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportTelephoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.telephone.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportTelephoneQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportUsersQueryKey(options: Parameters<typeof client.report.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users', keyArgs] as const
}

export function getReportUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.users.get>>['error'], null>,
>(options: Parameters<typeof client.report.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportUsersQueryKey>
  >({
    queryKey: getReportUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReportUsers<
  TData = Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.users.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportUsersUserIdMeetingsQueryKey(
  params: Parameters<typeof client.report.users>[0],
  options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/users/{userId}/meetings', params, keyArgs] as const
}

export function getReportUsersUserIdMeetingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.users>[0],
  options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportUsersUserIdMeetingsQueryKey>
  >({
    queryKey: getReportUsersUserIdMeetingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .users(params)
        .meetings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportUsersUserIdMeetings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.users>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.users>['meetings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportUsersUserIdMeetingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.report.users>['meetings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportUsersUserIdMeetingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportWebinarsWebinarIdQueryKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}', params] as const
}

export function getReportWebinarsWebinarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportWebinarsWebinarIdQueryKey>
  >({
    queryKey: getReportWebinarsWebinarIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .webinars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.webinars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportWebinarsWebinarIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportWebinarsWebinarIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportWebinarsWebinarIdParticipantsQueryKey(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/webinars/{webinarId}/participants', params, keyArgs] as const
}

export function getReportWebinarsWebinarIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportWebinarsWebinarIdParticipantsQueryKey>
  >({
    queryKey: getReportWebinarsWebinarIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .webinars(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportWebinarsWebinarIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.webinars>['participants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportWebinarsWebinarIdParticipantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['participants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportWebinarsWebinarIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportWebinarsWebinarIdPollsQueryKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}/polls', params] as const
}

export function getReportWebinarsWebinarIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportWebinarsWebinarIdPollsQueryKey>
  >({
    queryKey: getReportWebinarsWebinarIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .webinars(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.webinars>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportWebinarsWebinarIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportWebinarsWebinarIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getReportWebinarsWebinarIdQaQueryKey(
  params: Parameters<typeof client.report.webinars>[0],
) {
  return ['report', '/report/webinars/{webinarId}/qa', params] as const
}

export function getReportWebinarsWebinarIdQaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.webinars>[0],
  options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportWebinarsWebinarIdQaQueryKey>
  >({
    queryKey: getReportWebinarsWebinarIdQaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .webinars(params)
        .qa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReportWebinarsWebinarIdQa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.webinars>['qa']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportWebinarsWebinarIdQaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.webinars>['qa']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportWebinarsWebinarIdQaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRolesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.post>[0]
          options?: Parameters<typeof client.roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRolesRoleIdQueryKey(params: Parameters<typeof client.roles>[0]) {
  return ['roles', '/roles/{roleId}', params] as const
}

export function getRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesRoleIdQueryKey>
  >({
    queryKey: getRolesRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRolesRoleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteRolesRoleIdMutationKey() {
  return ['roles', '/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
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
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRolesRoleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchRolesRoleIdMutationKey() {
  return ['roles', '/roles/{roleId}', 'PATCH'] as const
}

export function getPatchRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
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
      const { data, error } = await client.roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRolesRoleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRolesRoleIdMembersQueryKey(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{roleId}/members', params, keyArgs] as const
}

export function getRolesRoleIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRolesRoleIdMembersQueryKey>
  >({
    queryKey: getRolesRoleIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRolesRoleIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRolesRoleIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.roles>[0]) {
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
      const { data, error } = await client.roles(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRolesRoleIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.roles>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRolesRoleIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.roles>[0],
  params2: Parameters<ReturnType<typeof client.roles>['members']>[0],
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
      const { data, error } = await client.roles(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRolesRoleIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.roles>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  params2: () => Parameters<ReturnType<typeof client.roles>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRolesRoleIdMembersMemberIdMutationOptions<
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

export function getRoomsQueryKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function getRoomsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsQueryKey>
  >({
    queryKey: getRoomsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRooms<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rooms.post>[0]
          options?: Parameters<typeof client.rooms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRoomsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsAccountProfileQueryKey() {
  return ['rooms', '/rooms/account_profile'] as const
}

export function getRoomsAccountProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.account_profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.account_profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsAccountProfileQueryKey>
  >({
    queryKey: getRoomsAccountProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.account_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsAccountProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rooms.account_profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsAccountProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.account_profile.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsAccountProfileQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchRoomsAccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsAccountProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsAccountSettingsQueryKey(
  options: Parameters<typeof client.rooms.account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/account_settings', keyArgs] as const
}

export function getRoomsAccountSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.get>>['error'], null>,
>(options: Parameters<typeof client.rooms.account_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.account_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsAccountSettingsQueryKey>
  >({
    queryKey: getRoomsAccountSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.account_settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsAccountSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rooms.account_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rooms.account_settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRoomsAccountSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchRoomsAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.account_settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsAccountSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsDigitalSignageQueryKey(
  options?: Parameters<typeof client.rooms.digital_signage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/digital_signage', keyArgs] as const
}

export function getRoomsDigitalSignageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.digital_signage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsDigitalSignageQueryKey>
  >({
    queryKey: getRoomsDigitalSignageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.digital_signage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsDigitalSignage<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.digital_signage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rooms.digital_signage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsDigitalSignageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.digital_signage.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsDigitalSignageQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchRoomsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.events.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rooms.events.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rooms.events.patch>[0]
          options?: Parameters<typeof client.rooms.events.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsLocationsQueryKey(
  options?: Parameters<typeof client.rooms.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations', keyArgs] as const
}

export function getRoomsLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsLocationsQueryKey>
  >({
    queryKey: getRoomsLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsLocations<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rooms.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.locations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostRoomsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rooms.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rooms.locations.post>[0]
          options?: Parameters<typeof client.rooms.locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRoomsLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsLocationsStructureQueryKey() {
  return ['rooms', '/rooms/locations/structure'] as const
}

export function getRoomsLocationsStructureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.structure.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.locations.structure.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsLocationsStructureQueryKey>
  >({
    queryKey: getRoomsLocationsStructureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.locations.structure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsLocationsStructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.locations.structure.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rooms.locations.structure.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsLocationsStructureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.locations.structure.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsLocationsStructureQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchRoomsLocationsStructure<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rooms.locations.structure.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsLocationsStructureMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsLocationsLocationIdQueryKey(
  params: Parameters<typeof client.rooms.locations>[0],
) {
  return ['rooms', '/rooms/locations/{locationId}', params] as const
}

export function getRoomsLocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsLocationsLocationIdQueryKey>
  >({
    queryKey: getRoomsLocationsLocationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rooms.locations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsLocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms.locations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomsLocationsLocationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.rooms.locations>[0]) {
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
      const { data, error } = await client.rooms.locations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRoomsLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms.locations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsLocationsLocationIdMutationOptions<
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

export function getPutRoomsLocationsLocationIdLocationMutationKey() {
  return ['rooms', '/rooms/locations/{locationId}/location', 'PUT'] as const
}

export function getPutRoomsLocationsLocationIdLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms.locations>[0]) {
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
      const { data, error } = await client.rooms.locations(params).location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRoomsLocationsLocationIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms.locations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRoomsLocationsLocationIdLocationMutationOptions<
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

export function getRoomsLocationsLocationIdSettingsQueryKey(
  params: Parameters<typeof client.rooms.locations>[0],
  options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/locations/{locationId}/settings', params, keyArgs] as const
}

export function getRoomsLocationsLocationIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms.locations>[0],
  options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsLocationsLocationIdSettingsQueryKey>
  >({
    queryKey: getRoomsLocationsLocationIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms
        .locations(params)
        .settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsLocationsLocationIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rooms.locations>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsLocationsLocationIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rooms.locations>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRoomsLocationsLocationIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.rooms.locations>[0]) {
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
      const { data, error } = await client.rooms.locations(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRoomsLocationsLocationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms.locations>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms.locations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsLocationsLocationIdSettingsMutationOptions<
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

export function getPatchRoomsIdEventsMutationKey() {
  return ['rooms', '/rooms/{id}/events', 'PATCH'] as const
}

export function getPatchRoomsIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRoomsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['events']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsIdEventsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsRoomIdQueryKey(params: Parameters<typeof client.rooms>[0]) {
  return ['rooms', '/rooms/{roomId}', params] as const
}

export function getRoomsRoomIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsRoomIdQueryKey>
  >({
    queryKey: getRoomsRoomIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rooms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsRoomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsRoomIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{roomId}', 'DELETE'] as const
}

export function getDeleteRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{roomId}', 'PATCH'] as const
}

export function getPatchRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsRoomIdDevicesQueryKey(params: Parameters<typeof client.rooms>[0]) {
  return ['rooms', '/rooms/{roomId}/devices', params] as const
}

export function getRoomsRoomIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsRoomIdDevicesQueryKey>
  >({
    queryKey: getRoomsRoomIdDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rooms(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsRoomIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rooms>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsRoomIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['devices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomsRoomIdDevicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.rooms>[0],
  params2: Parameters<ReturnType<typeof client.rooms>['devices']>[0],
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
        .rooms(params)
        .devices(params2)
        .app_version.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRoomsRoomIdDevicesDeviceIdAppVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rooms>['devices']>['app_version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  params2: () => Parameters<ReturnType<typeof client.rooms>['devices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRoomsRoomIdDevicesDeviceIdAppVersionMutationOptions<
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

export function getPutRoomsRoomIdLocationMutationKey() {
  return ['rooms', '/rooms/{roomId}/location', 'PUT'] as const
}

export function getPutRoomsRoomIdLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRoomsRoomIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['location']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRoomsRoomIdLocationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoomsRoomIdSettingsQueryKey(
  params: Parameters<typeof client.rooms>[0],
  options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{roomId}/settings', params, keyArgs] as const
}

export function getRoomsRoomIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsRoomIdSettingsQueryKey>
  >({
    queryKey: getRoomsRoomIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rooms(params)
        .settings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoomsRoomIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoomsRoomIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rooms>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRoomsRoomIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRoomsRoomIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRoomsRoomIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSipPhonesQueryKey(options?: Parameters<typeof client.sip_phones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip_phones', '/sip_phones', keyArgs] as const
}

export function getSipPhonesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.get>>['error'], null>,
>(options?: Parameters<typeof client.sip_phones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSipPhonesQueryKey>
  >({
    queryKey: getSipPhonesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sip_phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSipPhones<
  TData = Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sip_phones.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip_phones.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSipPhonesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSipPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.sip_phones.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sip_phones.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sip_phones.post>[0]
          options?: Parameters<typeof client.sip_phones.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSipPhonesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.sip_phones>[0]) {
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
      const { data, error } = await client.sip_phones(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sip_phones>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSipPhonesPhoneIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.sip_phones>[0]) {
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
      const { data, error } = await client.sip_phones(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchSipPhonesPhoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sip_phones>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sip_phones>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSipPhonesPhoneIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSipTrunkNumbersQueryKey() {
  return ['sip_trunk', '/sip_trunk/numbers'] as const
}

export function getSipTrunkNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.sip_trunk.numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSipTrunkNumbersQueryKey>
  >({
    queryKey: getSipTrunkNumbersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sip_trunk.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSipTrunkNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sip_trunk.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipTrunkNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip_trunk.numbers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSipTrunkNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTrackingFieldsQueryKey() {
  return ['tracking_fields', '/tracking_fields'] as const
}

export function getTrackingFieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.get>>['error'], null>,
>(options?: Parameters<typeof client.tracking_fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingFieldsQueryKey>
  >({
    queryKey: getTrackingFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTrackingFields<
  TData = Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tracking_fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_fields.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrackingFieldsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostTrackingFields<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tracking_fields.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tracking_fields.post>[0]
          options?: Parameters<typeof client.tracking_fields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTrackingFieldsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTrackingFieldsFieldIdQueryKey(
  params: Parameters<typeof client.tracking_fields>[0],
) {
  return ['tracking_fields', '/tracking_fields/{fieldId}', params] as const
}

export function getTrackingFieldsFieldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking_fields>[0],
  options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingFieldsFieldIdQueryKey>
  >({
    queryKey: getTrackingFieldsFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracking_fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTrackingFieldsFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracking_fields>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingFieldsFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracking_fields>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrackingFieldsFieldIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.tracking_fields>[0]) {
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
      const { data, error } = await client.tracking_fields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tracking_fields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTrackingFieldsFieldIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.tracking_fields>[0]) {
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
      const { data, error } = await client.tracking_fields(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchTrackingFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tracking_fields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTrackingFieldsFieldIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTspQueryKey() {
  return ['tsp', '/tsp'] as const
}

export function getTspQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.get>>['error'], null>,
>(options?: Parameters<typeof client.tsp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTspQueryKey>
  >({
    queryKey: getTspQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tsp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTsp<
  TData = Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tsp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTspQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tsp.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTspQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchTsp<
  TError = Exclude<Awaited<ReturnType<typeof client.tsp.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tsp.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tsp.patch>[0]
          options?: Parameters<typeof client.tsp.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTspMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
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
    queryKey: getUsersQueryKey(options),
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

export function injectUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersEmailQueryKey(options: Parameters<typeof client.users.email.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/email', keyArgs] as const
}

export function getUsersEmailQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.email.get>>['error'], null>,
>(options: Parameters<typeof client.users.email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersEmailQueryKey>
  >({
    queryKey: getUsersEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.email.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersEmail<
  TData = Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.email.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.email.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersEmailQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersMeZakQueryKey() {
  return ['users', '/users/me/zak'] as const
}

export function getUsersMeZakQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.zak.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.zak.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeZakQueryKey>
  >({
    queryKey: getUsersMeZakQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.zak.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersMeZak<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.zak.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.zak.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeZakQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.zak.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeZakQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersVanityNameQueryKey(
  options: Parameters<typeof client.users.vanity_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/vanity_name', keyArgs] as const
}

export function getUsersVanityNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.vanity_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.vanity_name.get>>['error'], null>,
>(options: Parameters<typeof client.users.vanity_name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersVanityNameQueryKey>
  >({
    queryKey: getUsersVanityNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.vanity_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersVanityName<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.vanity_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.vanity_name.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.vanity_name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersVanityNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.vanity_name.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersVanityNameQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersUserIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}', params, keyArgs] as const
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
    queryKey: getUsersUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdAssistantsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/assistants', params] as const
}

export function getUsersUserIdAssistantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAssistantsQueryKey>
  >({
    queryKey: getUsersUserIdAssistantsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .assistants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdAssistants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAssistantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['assistants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAssistantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).assistants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdAssistantsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).assistants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdAssistants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['assistants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdAssistantsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['assistants']>[0],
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
      const { data, error } = await client.users(params).assistants(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdAssistantsAssistantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['assistants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['assistants']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['assistants']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdAssistantsAssistantIdMutationOptions<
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

export function getPutUsersUserIdEmailMutationKey() {
  return ['users', '/users/{userId}/email', 'PUT'] as const
}

export function getPutUsersUserIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersUserIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersUserIdEmailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdMeetingTemplatesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/meeting_templates', params] as const
}

export function getUsersUserIdMeetingTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMeetingTemplatesQueryKey>
  >({
    queryKey: getUsersUserIdMeetingTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .meeting_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdMeetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['meeting_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMeetingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['meeting_templates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdMeetingTemplatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUsersUserIdMeetingsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/meetings', params, keyArgs] as const
}

export function getUsersUserIdMeetingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMeetingsQueryKey>
  >({
    queryKey: getUsersUserIdMeetingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .meetings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdMeetings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMeetingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['meetings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdMeetingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).meetings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdMeetings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['meetings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdMeetingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdPacQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/pac', params] as const
}

export function getUsersUserIdPacQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPacQueryKey>
  >({
    queryKey: getUsersUserIdPacQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .pac.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdPac<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['pac']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPacQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['pac']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdPacQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectPutUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersUserIdPasswordMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdPermissionsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/permissions', params] as const
}

export function getUsersUserIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPermissionsQueryKey>
  >({
    queryKey: getUsersUserIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).picture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdPicture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['picture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdPictureMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).presence_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersUserIdPresenceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersUserIdPresenceStatusMutationOptions<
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

export function getUsersUserIdRecordingsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/recordings', params, keyArgs] as const
}

export function getUsersUserIdRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdRecordingsQueryKey>
  >({
    queryKey: getUsersUserIdRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .recordings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['recordings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdRecordingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUsersUserIdSchedulersQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/schedulers', params] as const
}

export function getUsersUserIdSchedulersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSchedulersQueryKey>
  >({
    queryKey: getUsersUserIdSchedulersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .schedulers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdSchedulers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSchedulersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['schedulers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdSchedulersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).schedulers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdSchedulers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['schedulers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdSchedulersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['schedulers']>[0],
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
      const { data, error } = await client.users(params).schedulers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdSchedulersSchedulerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['schedulers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['schedulers']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdSchedulersSchedulerIdMutationOptions<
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

export function getUsersUserIdSettingsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/settings', params, keyArgs] as const
}

export function getUsersUserIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSettingsQueryKey>
  >({
    queryKey: getUsersUserIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['settings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchUsersUserIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersUserIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
        .users(params)
        .settings.virtual_backgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdSettingsVirtualBackgroundsMutationOptions<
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
>(params: Parameters<typeof client.users>[0]) {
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
        .users(params)
        .settings.virtual_backgrounds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdSettingsVirtualBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['settings']['virtual_backgrounds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdSettingsVirtualBackgroundsMutationOptions<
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

export function getPutUsersUserIdStatusMutationKey() {
  return ['users', '/users/{userId}/status', 'PUT'] as const
}

export function getPutUsersUserIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersUserIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdTokenQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/token', params, keyArgs] as const
}

export function getUsersUserIdTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTokenQueryKey>
  >({
    queryKey: getUsersUserIdTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['token']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdTokenQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdTokenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdTspQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/tsp', params] as const
}

export function getUsersUserIdTspQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTspQueryKey>
  >({
    queryKey: getUsersUserIdTspQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tsp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdTsp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTspQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['tsp']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdTspQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).tsp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdTsp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdTspMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).tsp.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchUsersUserIdTspSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tsp']['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersUserIdTspSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdTspTspIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
) {
  return ['users', '/users/{userId}/tsp/{tspId}', params, params2] as const
}

export function getUsersUserIdTspTspIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTspTspIdQueryKey>
  >({
    queryKey: getUsersUserIdTspTspIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tsp(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdTspTspId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTspTspIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['tsp']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdTspTspIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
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
      const { data, error } = await client.users(params).tsp(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdTspTspIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tsp']>[0],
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
      const { data, error } = await client.users(params).tsp(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchUsersUserIdTspTspId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tsp']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tsp']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersUserIdTspTspIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersUserIdWebinarTemplatesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/webinar_templates', params] as const
}

export function getUsersUserIdWebinarTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdWebinarTemplatesQueryKey>
  >({
    queryKey: getUsersUserIdWebinarTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .webinar_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdWebinarTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['webinar_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdWebinarTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['webinar_templates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdWebinarTemplatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUsersUserIdWebinarsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/webinars', params, keyArgs] as const
}

export function getUsersUserIdWebinarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdWebinarsQueryKey>
  >({
    queryKey: getUsersUserIdWebinarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .webinars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersUserIdWebinars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdWebinarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['webinars']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdWebinarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).webinars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersUserIdWebinars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['webinars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdWebinarsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebinarsWebinarIdQueryKey(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}', params, keyArgs] as const
}

export function getWebinarsWebinarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdQueryKey>
  >({
    queryKey: getWebinarsWebinarIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webinars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebinarsWebinarIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebinarsWebinarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebinarsWebinarIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchWebinarsWebinarIdMutationKey() {
  return ['webinars', '/webinars/{webinarId}', 'PATCH'] as const
}

export function getPatchWebinarsWebinarIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchWebinarsWebinarId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webinars>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebinarsWebinarIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).batch_registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebinarsWebinarIdBatchRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['batch_registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebinarsWebinarIdBatchRegistrantsMutationOptions<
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

export function getWebinarsWebinarIdPanelistsQueryKey(
  params: Parameters<typeof client.webinars>[0],
) {
  return ['webinars', '/webinars/{webinarId}/panelists', params] as const
}

export function getWebinarsWebinarIdPanelistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdPanelistsQueryKey>
  >({
    queryKey: getWebinarsWebinarIdPanelistsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .panelists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdPanelists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdPanelistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['panelists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdPanelistsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).panelists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebinarsWebinarIdPanelistsMutationOptions<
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

export function getDeleteWebinarsWebinarIdPanelistsMutationKey() {
  return ['webinars', '/webinars/{webinarId}/panelists', 'DELETE'] as const
}

export function getDeleteWebinarsWebinarIdPanelistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).panelists.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebinarsWebinarIdPanelists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['panelists']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebinarsWebinarIdPanelistsMutationOptions<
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
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['panelists']>[0],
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
      const { data, error } = await client.webinars(params).panelists(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebinarsWebinarIdPanelistsPanelistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['panelists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['panelists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebinarsWebinarIdPanelistsPanelistIdMutationOptions<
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

export function getWebinarsWebinarIdPollsQueryKey(params: Parameters<typeof client.webinars>[0]) {
  return ['webinars', '/webinars/{webinarId}/polls', params] as const
}

export function getWebinarsWebinarIdPollsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdPollsQueryKey>
  >({
    queryKey: getWebinarsWebinarIdPollsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .polls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdPolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['polls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdPollsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebinarsWebinarIdPolls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['polls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebinarsWebinarIdPollsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebinarsWebinarIdPollsPollIdQueryKey(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
) {
  return ['webinars', '/webinars/{webinarId}/polls/{pollId}', params, params2] as const
}

export function getWebinarsWebinarIdPollsPollIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdPollsPollIdQueryKey>
  >({
    queryKey: getWebinarsWebinarIdPollsPollIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .polls(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdPollsPollId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdPollsPollIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['polls']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdPollsPollIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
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
      const { data, error } = await client.webinars(params).polls(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebinarsWebinarIdPollsPollIdMutationOptions<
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
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['polls']>[0],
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
      const { data, error } = await client.webinars(params).polls(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebinarsWebinarIdPollsPollId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['polls']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['polls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebinarsWebinarIdPollsPollIdMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsQueryKey(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webinars', '/webinars/{webinarId}/registrants', params, keyArgs] as const
}

export function getWebinarsWebinarIdRegistrantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdRegistrantsQueryKey>
  >({
    queryKey: getWebinarsWebinarIdRegistrantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .registrants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdRegistrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdRegistrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdRegistrantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).registrants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebinarsWebinarIdRegistrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebinarsWebinarIdRegistrantsMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsQuestionsQueryKey(
  params: Parameters<typeof client.webinars>[0],
) {
  return ['webinars', '/webinars/{webinarId}/registrants/questions', params] as const
}

export function getWebinarsWebinarIdRegistrantsQuestionsQueryOptions<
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
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdRegistrantsQuestionsQueryKey>
  >({
    queryKey: getWebinarsWebinarIdRegistrantsQuestionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .registrants.questions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdRegistrantsQuestions<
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
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdRegistrantsQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['registrants']['questions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdRegistrantsQuestionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.webinars>[0]) {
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
        .webinars(params)
        .registrants.questions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchWebinarsWebinarIdRegistrantsQuestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['questions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebinarsWebinarIdRegistrantsQuestionsMutationOptions<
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
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).registrants.status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebinarsWebinarIdRegistrantsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webinars>['registrants']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebinarsWebinarIdRegistrantsStatusMutationOptions<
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

export function getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey(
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

export function getWebinarsWebinarIdRegistrantsRegistrantIdQueryOptions<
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
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey>
  >({
    queryKey: getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .registrants(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdRegistrantsRegistrantId<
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
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdRegistrantsRegistrantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webinars>['registrants']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdRegistrantsRegistrantIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.webinars>[0],
  params2: Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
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
        .webinars(params)
        .registrants(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebinarsWebinarIdRegistrantsRegistrantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webinars>['registrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  params2: () => Parameters<ReturnType<typeof client.webinars>['registrants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebinarsWebinarIdRegistrantsRegistrantIdMutationOptions<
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

export function getPutWebinarsWebinarIdStatusMutationKey() {
  return ['webinars', '/webinars/{webinarId}/status', 'PUT'] as const
}

export function getPutWebinarsWebinarIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webinars>[0]) {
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
      const { data, error } = await client.webinars(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebinarsWebinarIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebinarsWebinarIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebinarsWebinarIdTrackingSourcesQueryKey(
  params: Parameters<typeof client.webinars>[0],
) {
  return ['webinars', '/webinars/{webinarId}/tracking_sources', params] as const
}

export function getWebinarsWebinarIdTrackingSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webinars>[0],
  options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebinarsWebinarIdTrackingSourcesQueryKey>
  >({
    queryKey: getWebinarsWebinarIdTrackingSourcesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webinars(params)
        .tracking_sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebinarsWebinarIdTrackingSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webinars>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webinars>['tracking_sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebinarsWebinarIdTrackingSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webinars>['tracking_sources']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebinarsWebinarIdTrackingSourcesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
