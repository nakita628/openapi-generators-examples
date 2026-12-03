import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getBankAccountsKey() {
  return ['bank_accounts'] as const
}

export function getBillingGroupsKey() {
  return ['billing_groups'] as const
}

export function getBookletsKey() {
  return ['booklets'] as const
}

export function getBuckslipsKey() {
  return ['buckslips'] as const
}

export function getBulkKey() {
  return ['bulk'] as const
}

export function getCampaignsKey() {
  return ['campaigns'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getChecksKey() {
  return ['checks'] as const
}

export function getCreativesKey() {
  return ['creatives'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getIdentityValidationKey() {
  return ['identity_validation'] as const
}

export function getInformedDeliveryCampaignsKey() {
  return ['informed_delivery_campaigns'] as const
}

export function getIntlVerificationsKey() {
  return ['intl_verifications'] as const
}

export function getLettersKey() {
  return ['letters'] as const
}

export function getLinksKey() {
  return ['links'] as const
}

export function getPostcardsKey() {
  return ['postcards'] as const
}

export function getQrCodeAnalyticsKey() {
  return ['qr_code_analytics'] as const
}

export function getResourceProofsKey() {
  return ['resource_proofs'] as const
}

export function getSelfMailersKey() {
  return ['self_mailers'] as const
}

export function getSnapPacksKey() {
  return ['snap_packs'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUploadsKey() {
  return ['uploads'] as const
}

export function getUsAutocompletionsKey() {
  return ['us_autocompletions'] as const
}

export function getUsReverseGeocodeLookupsKey() {
  return ['us_reverse_geocode_lookups'] as const
}

export function getUsVerificationsKey() {
  return ['us_verifications'] as const
}

export function getUsZipLookupsKey() {
  return ['us_zip_lookups'] as const
}

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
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
    queryKey: getAccountsQueryKey(),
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

export function createAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAddressesQueryKey(options?: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function getAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesQueryKey>
  >({
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAddressesMutationKey() {
  return ['addresses', '/addresses', 'POST'] as const
}

export function getPostAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.addresses.post>[0]
      options?: Parameters<typeof client.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesAdrIdQueryKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{adr_id}', params] as const
}

export function getAddressesAdrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAdrIdQueryKey>
  >({
    queryKey: getAddressesAdrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAddressesAdrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAdrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesAdrIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAddressesAdrIdMutationKey() {
  return ['addresses', '/addresses/{adr_id}', 'DELETE'] as const
}

export function getDeleteAddressesAdrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddressesAdrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAddressesAdrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAddressesAdrIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBankAccountsBankIdVerifyMutationKey() {
  return ['bank_accounts', '/bank_accounts/{bank_id}/verify', 'POST'] as const
}

export function getPostBankAccountsBankIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bank_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bank_accounts>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bank_accounts>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankAccountsBankIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_accounts(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankAccountsBankIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bank_accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bank_accounts>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bank_accounts>['verify']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankAccountsBankIdVerifyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBankAccountsBankIdQueryKey(params: Parameters<typeof client.bank_accounts>[0]) {
  return ['bank_accounts', '/bank_accounts/{bank_id}', params] as const
}

export function getBankAccountsBankIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bank_accounts>[0],
  options?: Parameters<ReturnType<typeof client.bank_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankAccountsBankIdQueryKey>
  >({
    queryKey: getBankAccountsBankIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bank_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBankAccountsBankId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bank_accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBankAccountsBankIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bank_accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBankAccountsBankIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBankAccountsBankIdMutationKey() {
  return ['bank_accounts', '/bank_accounts/{bank_id}', 'DELETE'] as const
}

export function getDeleteBankAccountsBankIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bank_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bank_accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bank_accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBankAccountsBankIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBankAccountsBankId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bank_accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bank_accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bank_accounts>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBankAccountsBankIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBankAccountsQueryKey(options?: Parameters<typeof client.bank_accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bank_accounts', '/bank_accounts', keyArgs] as const
}

export function getBankAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.bank_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBankAccountsQueryKey>
  >({
    queryKey: getBankAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bank_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBankAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBankAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bank_accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBankAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBankAccountsMutationKey() {
  return ['bank_accounts', '/bank_accounts', 'POST'] as const
}

export function getPostBankAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bank_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bank_accounts.post>[0]
      options?: Parameters<typeof client.bank_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bank_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bank_accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bank_accounts.post>[0]
            options?: Parameters<typeof client.bank_accounts.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBankAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBillingGroupsBgIdQueryKey(params: Parameters<typeof client.billing_groups>[0]) {
  return ['billing_groups', '/billing_groups/{bg_id}', params] as const
}

export function getBillingGroupsBgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsBgIdQueryKey>
  >({
    queryKey: getBillingGroupsBgIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .billing_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBillingGroupsBgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.billing_groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBillingGroupsBgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillingGroupsBgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostBillingGroupsBgIdMutationKey() {
  return ['billing_groups', '/billing_groups/{bg_id}', 'POST'] as const
}

export function getPostBillingGroupsBgIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_groups>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing_groups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.billing_groups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingGroupsBgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_groups(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBillingGroupsBgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.billing_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.billing_groups>['post']>[0]
            options?: Parameters<ReturnType<typeof client.billing_groups>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBillingGroupsBgIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBillingGroupsQueryKey(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing_groups', '/billing_groups', keyArgs] as const
}

export function getBillingGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.billing_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsQueryKey>
  >({
    queryKey: getBillingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBillingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBillingGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillingGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBillingGroupsMutationKey() {
  return ['billing_groups', '/billing_groups', 'POST'] as const
}

export function getPostBillingGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing_groups.post>[0]
      options?: Parameters<typeof client.billing_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.billing_groups.post>[0]
            options?: Parameters<typeof client.billing_groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBillingGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookletsBookletIdQueryKey(params: Parameters<typeof client.booklets>[0]) {
  return ['booklets', '/booklets/{booklet_id}', params] as const
}

export function getBookletsBookletIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.booklets>[0],
  options?: Parameters<ReturnType<typeof client.booklets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookletsBookletIdQueryKey>
  >({
    queryKey: getBookletsBookletIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .booklets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookletsBookletId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.booklets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookletsBookletIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.booklets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBookletsBookletIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteBookletsBookletIdMutationKey() {
  return ['booklets', '/booklets/{booklet_id}', 'DELETE'] as const
}

export function getDeleteBookletsBookletIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.booklets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.booklets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.booklets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.booklets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookletsBookletIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booklets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBookletsBookletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.booklets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.booklets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.booklets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.booklets>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBookletsBookletIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookletsQueryKey(options?: Parameters<typeof client.booklets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booklets', '/booklets', keyArgs] as const
}

export function getBookletsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.get>>['error'], null>,
>(options?: Parameters<typeof client.booklets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBookletsQueryKey>
  >({
    queryKey: getBookletsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.booklets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBooklets<
  TData = Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBookletsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.booklets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBookletsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBookletsMutationKey() {
  return ['booklets', '/booklets', 'POST'] as const
}

export function getPostBookletsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booklets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booklets.post>[0]
      options?: Parameters<typeof client.booklets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookletsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booklets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBooklets<
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.booklets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.booklets.post>[0]
            options?: Parameters<typeof client.booklets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookletsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBuckslipsQueryKey(options?: Parameters<typeof client.buckslips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckslips', '/buckslips', keyArgs] as const
}

export function getBuckslipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.get>>['error'], null>,
>(options?: Parameters<typeof client.buckslips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuckslipsQueryKey>
  >({
    queryKey: getBuckslipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.buckslips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBuckslips<
  TData = Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBuckslipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckslips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBuckslipsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBuckslipsMutationKey() {
  return ['buckslips', '/buckslips', 'POST'] as const
}

export function getPostBuckslipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.buckslips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.buckslips.post>[0]
      options?: Parameters<typeof client.buckslips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuckslipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBuckslips<
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.buckslips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.buckslips.post>[0]
            options?: Parameters<typeof client.buckslips.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBuckslipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBuckslipsBuckslipIdQueryKey(params: Parameters<typeof client.buckslips>[0]) {
  return ['buckslips', '/buckslips/{buckslip_id}', params] as const
}

export function getBuckslipsBuckslipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckslips>[0],
  options?: Parameters<ReturnType<typeof client.buckslips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuckslipsBuckslipIdQueryKey>
  >({
    queryKey: getBuckslipsBuckslipIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckslips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBuckslipsBuckslipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.buckslips>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuckslipsBuckslipIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckslips>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuckslipsBuckslipIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBuckslipsBuckslipIdMutationKey() {
  return ['buckslips', '/buckslips/{buckslip_id}', 'DELETE'] as const
}

export function getDeleteBuckslipsBuckslipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckslips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckslips>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.buckslips>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.buckslips>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBuckslipsBuckslipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckslips(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBuckslipsBuckslipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.buckslips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.buckslips>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.buckslips>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBuckslipsBuckslipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBuckslipsBuckslipIdMutationKey() {
  return ['buckslips', '/buckslips/{buckslip_id}', 'PATCH'] as const
}

export function getPatchBuckslipsBuckslipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckslips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckslips>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.buckslips>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBuckslipsBuckslipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckslips(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBuckslipsBuckslipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.buckslips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.buckslips>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.buckslips>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBuckslipsBuckslipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBuckslipsBuckslipIdOrdersQueryKey(
  params: Parameters<typeof client.buckslips>[0],
  options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckslips', '/buckslips/{buckslip_id}/orders', params, keyArgs] as const
}

export function getBuckslipsBuckslipIdOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckslips>[0],
  options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuckslipsBuckslipIdOrdersQueryKey>
  >({
    queryKey: getBuckslipsBuckslipIdOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckslips(params)
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBuckslipsBuckslipIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.buckslips>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuckslipsBuckslipIdOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuckslipsBuckslipIdOrdersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBuckslipsBuckslipIdOrdersMutationKey() {
  return ['buckslips', '/buckslips/{buckslip_id}/orders', 'POST'] as const
}

export function getPostBuckslipsBuckslipIdOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckslips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckslips>['orders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.buckslips>['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuckslipsBuckslipIdOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckslips(params).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBuckslipsBuckslipIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.buckslips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.buckslips>['orders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.buckslips>['orders']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBuckslipsBuckslipIdOrdersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBulkUsVerificationsMutationKey() {
  return ['bulk', '/bulk/us_verifications', 'POST'] as const
}

export function getPostBulkUsVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.us_verifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.us_verifications.post>[0]
      options?: Parameters<typeof client.bulk.us_verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkUsVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.us_verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBulkUsVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.us_verifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bulk.us_verifications.post>[0]
            options?: Parameters<typeof client.bulk.us_verifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBulkUsVerificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBulkIntlVerificationsMutationKey() {
  return ['bulk', '/bulk/intl_verifications', 'POST'] as const
}

export function getPostBulkIntlVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bulk.intl_verifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.intl_verifications.post>[0]
      options?: Parameters<typeof client.bulk.intl_verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkIntlVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.intl_verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBulkIntlVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulk.intl_verifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bulk.intl_verifications.post>[0]
            options?: Parameters<typeof client.bulk.intl_verifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBulkIntlVerificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCampaignsQueryKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function getCampaignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.campaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsQueryKey>
  >({
    queryKey: getCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCampaignsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCampaignsMutationKey() {
  return ['campaigns', '/campaigns', 'POST'] as const
}

export function getPostCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.campaigns.post>[0]
      options?: Parameters<typeof client.campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.campaigns.post>[0]
            options?: Parameters<typeof client.campaigns.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCampaignsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCampaignsCmpIdQueryKey(params: Parameters<typeof client.campaigns>[0]) {
  return ['campaigns', '/campaigns/{cmp_id}', params] as const
}

export function getCampaignsCmpIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsCmpIdQueryKey>
  >({
    queryKey: getCampaignsCmpIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCampaignsCmpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.campaigns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCampaignsCmpIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCampaignsCmpIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCampaignsCmpIdMutationKey() {
  return ['campaigns', '/campaigns/{cmp_id}', 'DELETE'] as const
}

export function getDeleteCampaignsCmpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignsCmpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCampaignsCmpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCampaignsCmpIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchCampaignsCmpIdMutationKey() {
  return ['campaigns', '/campaigns/{cmp_id}', 'PATCH'] as const
}

export function getPatchCampaignsCmpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsCmpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCampaignsCmpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCampaignsCmpIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCampaignsCmpIdSendMutationKey() {
  return ['campaigns', '/campaigns/{cmp_id}/send', 'POST'] as const
}

export function getPostCampaignsCmpIdSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsCmpIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCampaignsCmpIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['send']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCampaignsCmpIdSendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCardsQueryKey(options?: Parameters<typeof client.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards', keyArgs] as const
}

export function getCardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(options?: Parameters<typeof client.cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsQueryKey>
  >({
    queryKey: getCardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCardsMutationKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function getPostCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cards.post>[0]
      options?: Parameters<typeof client.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cards.post>[0]
            options?: Parameters<typeof client.cards.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCardsCardIdQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{card_id}', params] as const
}

export function getCardsCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsCardIdQueryKey>
  >({
    queryKey: getCardsCardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCardsCardIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsCardIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'POST'] as const
}

export function getPostCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cards>['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsCardIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'DELETE'] as const
}

export function getDeleteCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCardsCardIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCardsCardIdOrdersQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{card_id}/orders', params, keyArgs] as const
}

export function getCardsCardIdOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsCardIdOrdersQueryKey>
  >({
    queryKey: getCardsCardIdOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCardsCardIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCardsCardIdOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsCardIdOrdersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostCardsCardIdOrdersMutationKey() {
  return ['cards', '/cards/{card_id}/orders', 'POST'] as const
}

export function getPostCardsCardIdOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['orders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCardsCardIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cards>['orders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['orders']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsCardIdOrdersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChecksQueryKey(options?: Parameters<typeof client.checks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checks', '/checks', keyArgs] as const
}

export function getChecksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(options?: Parameters<typeof client.checks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksQueryKey>
  >({
    queryKey: getChecksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChecks<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChecksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.checks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChecksMutationKey() {
  return ['checks', '/checks', 'POST'] as const
}

export function getPostChecksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checks.post>[0]
      options?: Parameters<typeof client.checks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checks.post>[0]
            options?: Parameters<typeof client.checks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChecksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChecksChkIdQueryKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{chk_id}', params] as const
}

export function getChecksChkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: Parameters<ReturnType<typeof client.checks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksChkIdQueryKey>
  >({
    queryKey: getChecksChkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChecksChkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.checks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChecksChkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecksChkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteChecksChkIdMutationKey() {
  return ['checks', '/checks/{chk_id}', 'DELETE'] as const
}

export function getDeleteChecksChkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecksChkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChecksChkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChecksChkIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreativesMutationKey() {
  return ['creatives', '/creatives', 'POST'] as const
}

export function getPostCreativesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.creatives.post>[0]
      options?: Parameters<typeof client.creatives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.creatives.post>[0]
            options?: Parameters<typeof client.creatives.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreativesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreativesCrvIdQueryKey(params: Parameters<typeof client.creatives>[0]) {
  return ['creatives', '/creatives/{crv_id}', params] as const
}

export function getCreativesCrvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.creatives>[0],
  options?: Parameters<ReturnType<typeof client.creatives>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreativesCrvIdQueryKey>
  >({
    queryKey: getCreativesCrvIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .creatives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCreativesCrvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.creatives>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCreativesCrvIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.creatives>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreativesCrvIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchCreativesCrvIdMutationKey() {
  return ['creatives', '/creatives/{crv_id}', 'PATCH'] as const
}

export function getPatchCreativesCrvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.creatives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.creatives>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.creatives>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.creatives>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCreativesCrvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.creatives(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCreativesCrvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.creatives>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creatives>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.creatives>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.creatives>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCreativesCrvIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdentityValidationMutationKey() {
  return ['identity_validation', '/identity_validation', 'POST'] as const
}

export function getPostIdentityValidationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.identity_validation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.identity_validation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.identity_validation.post>[0]
      options?: Parameters<typeof client.identity_validation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity_validation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityValidation<
  TError = Exclude<Awaited<ReturnType<typeof client.identity_validation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity_validation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity_validation.post>[0]
            options?: Parameters<typeof client.identity_validation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdentityValidationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInformedDeliveryCampaignsQueryKey() {
  return ['informed_delivery_campaigns', '/informed_delivery_campaigns'] as const
}

export function getInformedDeliveryCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.informed_delivery_campaigns.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInformedDeliveryCampaignsQueryKey>
  >({
    queryKey: getInformedDeliveryCampaignsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.informed_delivery_campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInformedDeliveryCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInformedDeliveryCampaignsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.informed_delivery_campaigns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInformedDeliveryCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostInformedDeliveryCampaignsMutationKey() {
  return ['informed_delivery_campaigns', '/informed_delivery_campaigns', 'POST'] as const
}

export function getPostInformedDeliveryCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.informed_delivery_campaigns.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.informed_delivery_campaigns.post>[0]
      options?: Parameters<typeof client.informed_delivery_campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInformedDeliveryCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.informed_delivery_campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInformedDeliveryCampaigns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.informed_delivery_campaigns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.informed_delivery_campaigns.post>[0]
            options?: Parameters<typeof client.informed_delivery_campaigns.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInformedDeliveryCampaignsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInformedDeliveryCampaignsUspsCampaignIdQueryKey(
  params: Parameters<typeof client.informed_delivery_campaigns>[0],
) {
  return [
    'informed_delivery_campaigns',
    '/informed_delivery_campaigns/{usps_campaign_id}',
    params,
  ] as const
}

export function getInformedDeliveryCampaignsUspsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.informed_delivery_campaigns>[0],
  options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInformedDeliveryCampaignsUspsCampaignIdQueryKey>
  >({
    queryKey: getInformedDeliveryCampaignsUspsCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .informed_delivery_campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInformedDeliveryCampaignsUspsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.informed_delivery_campaigns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInformedDeliveryCampaignsUspsCampaignIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInformedDeliveryCampaignsUspsCampaignIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchInformedDeliveryCampaignsUspsCampaignIdMutationKey() {
  return [
    'informed_delivery_campaigns',
    '/informed_delivery_campaigns/{usps_campaign_id}',
    'PATCH',
  ] as const
}

export function getPatchInformedDeliveryCampaignsUspsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.informed_delivery_campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInformedDeliveryCampaignsUspsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.informed_delivery_campaigns(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchInformedDeliveryCampaignsUspsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.informed_delivery_campaigns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchInformedDeliveryCampaignsUspsCampaignIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIntlVerificationsMutationKey() {
  return ['intl_verifications', '/intl_verifications', 'POST'] as const
}

export function getPostIntlVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intl_verifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intl_verifications.post>[0]
      options?: Parameters<typeof client.intl_verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntlVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intl_verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIntlVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.intl_verifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.intl_verifications.post>[0]
            options?: Parameters<typeof client.intl_verifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntlVerificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLettersLtrIdQueryKey(params: Parameters<typeof client.letters>[0]) {
  return ['letters', '/letters/{ltr_id}', params] as const
}

export function getLettersLtrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.letters>[0],
  options?: Parameters<ReturnType<typeof client.letters>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLettersLtrIdQueryKey>
  >({
    queryKey: getLettersLtrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .letters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLettersLtrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.letters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLettersLtrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.letters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLettersLtrIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteLettersLtrIdMutationKey() {
  return ['letters', '/letters/{ltr_id}', 'DELETE'] as const
}

export function getDeleteLettersLtrIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.letters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.letters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.letters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLettersLtrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.letters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLettersLtrId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.letters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.letters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.letters>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLettersLtrIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLettersQueryKey(options?: Parameters<typeof client.letters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['letters', '/letters', keyArgs] as const
}

export function getLettersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.letters.get>>['error'], null>,
>(options?: Parameters<typeof client.letters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLettersQueryKey>
  >({
    queryKey: getLettersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.letters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLetters<
  TData = Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.letters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLettersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.letters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLettersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLettersMutationKey() {
  return ['letters', '/letters', 'POST'] as const
}

export function getPostLettersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.letters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.letters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.letters.post>[0]
      options?: Parameters<typeof client.letters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLettersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.letters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLetters<
  TError = Exclude<Awaited<ReturnType<typeof client.letters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.letters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.letters.post>[0]
            options?: Parameters<typeof client.letters.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLettersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostcardsPscIdQueryKey(params: Parameters<typeof client.postcards>[0]) {
  return ['postcards', '/postcards/{psc_id}', params] as const
}

export function getPostcardsPscIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcards>[0],
  options?: Parameters<ReturnType<typeof client.postcards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostcardsPscIdQueryKey>
  >({
    queryKey: getPostcardsPscIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postcards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPostcardsPscId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.postcards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostcardsPscIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPostcardsPscIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeletePostcardsPscIdMutationKey() {
  return ['postcards', '/postcards/{psc_id}', 'DELETE'] as const
}

export function getDeletePostcardsPscIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postcards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postcards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postcards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.postcards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostcardsPscIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postcards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePostcardsPscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postcards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.postcards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.postcards>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePostcardsPscIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostcardsQueryKey(options?: Parameters<typeof client.postcards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postcards', '/postcards', keyArgs] as const
}

export function getPostcardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.get>>['error'], null>,
>(options?: Parameters<typeof client.postcards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostcardsQueryKey>
  >({
    queryKey: getPostcardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.postcards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPostcards<
  TData = Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPostcardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postcards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPostcardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPostcardsMutationKey() {
  return ['postcards', '/postcards', 'POST'] as const
}

export function getPostPostcardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.postcards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.postcards.post>[0]
      options?: Parameters<typeof client.postcards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostcardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postcards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPostcards<
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.postcards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.postcards.post>[0]
            options?: Parameters<typeof client.postcards.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostcardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQrCodeAnalyticsQueryKey(
  options?: Parameters<typeof client.qr_code_analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qr_code_analytics', '/qr_code_analytics', keyArgs] as const
}

export function getQrCodeAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr_code_analytics.get>>['error'], null>,
>(options?: Parameters<typeof client.qr_code_analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.qr_code_analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQrCodeAnalyticsQueryKey>
  >({
    queryKey: getQrCodeAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.qr_code_analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQrCodeAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr_code_analytics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQrCodeAnalyticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qr_code_analytics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQrCodeAnalyticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDomainsDomainIdQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domain_id}', params] as const
}

export function getDomainsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainIdQueryKey>
  >({
    queryKey: getDomainsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsDomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsDomainIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDomainsDomainIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinksLinkIdQueryKey(params: Parameters<typeof client.links>[0]) {
  return ['links', '/links/{link_id}', params] as const
}

export function getLinksLinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.links>[0],
  options?: Parameters<ReturnType<typeof client.links>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.links>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinksLinkIdQueryKey>
  >({
    queryKey: getLinksLinkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .links(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinksLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.links>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLinksLinkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.links>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinksLinkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteLinksLinkIdMutationKey() {
  return ['links', '/links/{link_id}', 'DELETE'] as const
}

export function getDeleteLinksLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.links>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.links>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.links(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLinksLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.links>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.links>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLinksLinkIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchLinksLinkIdMutationKey() {
  return ['links', '/links/{link_id}', 'PATCH'] as const
}

export function getPatchLinksLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.links>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.links>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.links>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.links(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchLinksLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.links>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.links>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.links>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchLinksLinkIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinksQueryKey(options?: Parameters<typeof client.links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['links', '/links', keyArgs] as const
}

export function getLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(options?: Parameters<typeof client.links.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinksQueryKey>
  >({
    queryKey: getLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLinksMutationKey() {
  return ['links', '/links', 'POST'] as const
}

export function getPostLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.links.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.links.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.links.post>[0]
      options?: Parameters<typeof client.links.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.links.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.links.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.links.post>[0]
            options?: Parameters<typeof client.links.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getResourceProofsResPrfIdQueryKey(
  params: Parameters<typeof client.resource_proofs>[0],
) {
  return ['resource_proofs', '/resource_proofs/{res_prf_id}', params] as const
}

export function getResourceProofsResPrfIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resource_proofs>[0],
  options?: Parameters<ReturnType<typeof client.resource_proofs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceProofsResPrfIdQueryKey>
  >({
    queryKey: getResourceProofsResPrfIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resource_proofs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourceProofsResPrfId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.resource_proofs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourceProofsResPrfIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resource_proofs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourceProofsResPrfIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchResourceProofsResPrfIdMutationKey() {
  return ['resource_proofs', '/resource_proofs/{res_prf_id}', 'PATCH'] as const
}

export function getPatchResourceProofsResPrfIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resource_proofs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resource_proofs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.resource_proofs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourceProofsResPrfIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_proofs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchResourceProofsResPrfId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resource_proofs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resource_proofs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resource_proofs>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchResourceProofsResPrfIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostResourceProofsMutationKey() {
  return ['resource_proofs', '/resource_proofs', 'POST'] as const
}

export function getPostResourceProofsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_proofs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resource_proofs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resource_proofs.post>[0]
      options?: Parameters<typeof client.resource_proofs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceProofsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_proofs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResourceProofs<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_proofs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resource_proofs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resource_proofs.post>[0]
            options?: Parameters<typeof client.resource_proofs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostResourceProofsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfMailersSfmIdQueryKey(params: Parameters<typeof client.self_mailers>[0]) {
  return ['self_mailers', '/self_mailers/{sfm_id}', params] as const
}

export function getSelfMailersSfmIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self_mailers>[0],
  options?: Parameters<ReturnType<typeof client.self_mailers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfMailersSfmIdQueryKey>
  >({
    queryKey: getSelfMailersSfmIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .self_mailers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfMailersSfmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self_mailers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfMailersSfmIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self_mailers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfMailersSfmIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSelfMailersSfmIdMutationKey() {
  return ['self_mailers', '/self_mailers/{sfm_id}', 'DELETE'] as const
}

export function getDeleteSelfMailersSfmIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self_mailers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self_mailers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self_mailers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self_mailers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfMailersSfmIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self_mailers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfMailersSfmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self_mailers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self_mailers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self_mailers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self_mailers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSelfMailersSfmIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfMailersQueryKey(options?: Parameters<typeof client.self_mailers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self_mailers', '/self_mailers', keyArgs] as const
}

export function getSelfMailersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.get>>['error'], null>,
>(options?: Parameters<typeof client.self_mailers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfMailersQueryKey>
  >({
    queryKey: getSelfMailersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self_mailers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfMailers<
  TData = Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfMailersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self_mailers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfMailersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfMailersMutationKey() {
  return ['self_mailers', '/self_mailers', 'POST'] as const
}

export function getPostSelfMailersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self_mailers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self_mailers.post>[0]
      options?: Parameters<typeof client.self_mailers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfMailersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self_mailers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfMailers<
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self_mailers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self_mailers.post>[0]
            options?: Parameters<typeof client.self_mailers.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfMailersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSnapPacksSnapPackIdQueryKey(params: Parameters<typeof client.snap_packs>[0]) {
  return ['snap_packs', '/snap_packs/{snap_pack_id}', params] as const
}

export function getSnapPacksSnapPackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snap_packs>[0],
  options?: Parameters<ReturnType<typeof client.snap_packs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapPacksSnapPackIdQueryKey>
  >({
    queryKey: getSnapPacksSnapPackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snap_packs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSnapPacksSnapPackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.snap_packs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSnapPacksSnapPackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snap_packs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnapPacksSnapPackIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSnapPacksSnapPackIdMutationKey() {
  return ['snap_packs', '/snap_packs/{snap_pack_id}', 'DELETE'] as const
}

export function getDeleteSnapPacksSnapPackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.snap_packs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snap_packs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snap_packs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.snap_packs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnapPacksSnapPackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snap_packs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSnapPacksSnapPackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snap_packs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snap_packs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snap_packs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snap_packs>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSnapPacksSnapPackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSnapPacksQueryKey(options?: Parameters<typeof client.snap_packs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snap_packs', '/snap_packs', keyArgs] as const
}

export function getSnapPacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.get>>['error'], null>,
>(options?: Parameters<typeof client.snap_packs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSnapPacksQueryKey>
  >({
    queryKey: getSnapPacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.snap_packs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSnapPacks<
  TData = Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSnapPacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snap_packs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnapPacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSnapPacksMutationKey() {
  return ['snap_packs', '/snap_packs', 'POST'] as const
}

export function getPostSnapPacksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.snap_packs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.snap_packs.post>[0]
      options?: Parameters<typeof client.snap_packs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapPacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snap_packs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSnapPacks<
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.snap_packs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.snap_packs.post>[0]
            options?: Parameters<typeof client.snap_packs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSnapPacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTmplIdVersionsVrsnIdQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return ['templates', '/templates/{tmpl_id}/versions/{vrsn_id}', params, params2] as const
}

export function getTemplatesTmplIdVersionsVrsnIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTmplIdVersionsVrsnIdQueryKey>
  >({
    queryKey: getTemplatesTmplIdVersionsVrsnIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTmplIdVersionsVrsnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTmplIdVersionsVrsnIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTmplIdVersionsVrsnIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostTemplatesTmplIdVersionsVrsnIdMutationKey() {
  return ['templates', '/templates/{tmpl_id}/versions/{vrsn_id}', 'POST'] as const
}

export function getPostTemplatesTmplIdVersionsVrsnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTmplIdVersionsVrsnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTmplIdVersionsVrsnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTmplIdVersionsVrsnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTemplatesTmplIdVersionsVrsnIdMutationKey() {
  return ['templates', '/templates/{tmpl_id}/versions/{vrsn_id}', 'DELETE'] as const
}

export function getDeleteTemplatesTmplIdVersionsVrsnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTmplIdVersionsVrsnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplatesTmplIdVersionsVrsnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTemplatesTmplIdVersionsVrsnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTmplIdVersionsQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{tmpl_id}/versions', params, keyArgs] as const
}

export function getTemplatesTmplIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTmplIdVersionsQueryKey>
  >({
    queryKey: getTemplatesTmplIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTmplIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTmplIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTmplIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTemplatesTmplIdVersionsMutationKey() {
  return ['templates', '/templates/{tmpl_id}/versions', 'POST'] as const
}

export function getPostTemplatesTmplIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTmplIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTmplIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTmplIdVersionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTmplIdQueryKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{tmpl_id}', params] as const
}

export function getTemplatesTmplIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTmplIdQueryKey>
  >({
    queryKey: getTemplatesTmplIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTmplId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTmplIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesTmplIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplatesTmplIdMutationKey() {
  return ['templates', '/templates/{tmpl_id}', 'POST'] as const
}

export function getPostTemplatesTmplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTmplIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTmplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTmplIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTemplatesTmplIdMutationKey() {
  return ['templates', '/templates/{tmpl_id}', 'DELETE'] as const
}

export function getDeleteTemplatesTmplIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTmplIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplatesTmplId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTemplatesTmplIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUploadsQueryKey(options?: Parameters<typeof client.uploads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uploads', '/uploads', keyArgs] as const
}

export function getUploadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.get>>['error'], null>,
>(options?: Parameters<typeof client.uploads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsQueryKey>
  >({
    queryKey: getUploadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUploads<
  TData = Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uploads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUploadsMutationKey() {
  return ['uploads', '/uploads', 'POST'] as const
}

export function getPostUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uploads.post>[0]
      options?: Parameters<typeof client.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.uploads.post>[0]
            options?: Parameters<typeof client.uploads.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUploadsUplIdQueryKey(params: Parameters<typeof client.uploads>[0]) {
  return ['uploads', '/uploads/{upl_id}', params] as const
}

export function getUploadsUplIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.uploads>[0],
  options?: Parameters<ReturnType<typeof client.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsUplIdQueryKey>
  >({
    queryKey: getUploadsUplIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsUplId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsUplIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadsUplIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUploadsUplIdMutationKey() {
  return ['uploads', '/uploads/{upl_id}', 'DELETE'] as const
}

export function getDeleteUploadsUplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUploadsUplIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUploadsUplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.uploads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.uploads>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUploadsUplIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUploadsUplIdMutationKey() {
  return ['uploads', '/uploads/{upl_id}', 'PATCH'] as const
}

export function getPatchUploadsUplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.uploads>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.uploads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUploadsUplIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUploadsUplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.uploads>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.uploads>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUploadsUplIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadsUplIdFileMutationKey() {
  return ['uploads', '/uploads/{upl_id}/file', 'POST'] as const
}

export function getPostUploadsUplIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.uploads>['file']['post']>[0]
      options?: Parameters<ReturnType<typeof client.uploads>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsUplIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads(params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadsUplIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['file']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.uploads>['file']['post']>[0]
            options?: Parameters<ReturnType<typeof client.uploads>['file']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsUplIdFileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadsUplIdExportsMutationKey() {
  return ['uploads', '/uploads/{upl_id}/exports', 'POST'] as const
}

export function getPostUploadsUplIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.uploads>['exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.uploads>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsUplIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads(params).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadsUplIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['exports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.uploads>['exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.uploads>['exports']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsUplIdExportsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUploadsUplIdReportQueryKey(params: Parameters<typeof client.uploads>[0]) {
  return ['uploads', '/uploads/{upl_id}/report', params] as const
}

export function getUploadsUplIdReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.uploads>[0],
  options?: Parameters<ReturnType<typeof client.uploads>['report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsUplIdReportQueryKey>
  >({
    queryKey: getUploadsUplIdReportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .uploads(params)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsUplIdReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsUplIdReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['report']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUploadsUplIdReportQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUploadsUplIdExportsExIdQueryKey(
  params: Parameters<typeof client.uploads>[0],
  params2: Parameters<ReturnType<typeof client.uploads>['exports']>[0],
) {
  return ['uploads', '/uploads/{upl_id}/exports/{ex_id}', params, params2] as const
}

export function getUploadsUplIdExportsExIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.uploads>[0],
  params2: Parameters<ReturnType<typeof client.uploads>['exports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsUplIdExportsExIdQueryKey>
  >({
    queryKey: getUploadsUplIdExportsExIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .uploads(params)
        .exports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsUplIdExportsExId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.uploads>[0],
  params2: () => Parameters<ReturnType<typeof client.uploads>['exports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsUplIdExportsExIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUploadsUplIdExportsExIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsAutocompletionsMutationKey() {
  return ['us_autocompletions', '/us_autocompletions', 'POST'] as const
}

export function getPostUsAutocompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.us_autocompletions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.us_autocompletions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.us_autocompletions.post>[0]
      options?: Parameters<typeof client.us_autocompletions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsAutocompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us_autocompletions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsAutocompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.us_autocompletions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.us_autocompletions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.us_autocompletions.post>[0]
            options?: Parameters<typeof client.us_autocompletions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsAutocompletionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsReverseGeocodeLookupsMutationKey() {
  return ['us_reverse_geocode_lookups', '/us_reverse_geocode_lookups', 'POST'] as const
}

export function getPostUsReverseGeocodeLookupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.us_reverse_geocode_lookups.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.us_reverse_geocode_lookups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.us_reverse_geocode_lookups.post>[0]
      options?: Parameters<typeof client.us_reverse_geocode_lookups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsReverseGeocodeLookupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us_reverse_geocode_lookups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsReverseGeocodeLookups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.us_reverse_geocode_lookups.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.us_reverse_geocode_lookups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.us_reverse_geocode_lookups.post>[0]
            options?: Parameters<typeof client.us_reverse_geocode_lookups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsReverseGeocodeLookupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsVerificationsMutationKey() {
  return ['us_verifications', '/us_verifications', 'POST'] as const
}

export function getPostUsVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.us_verifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.us_verifications.post>[0]
      options?: Parameters<typeof client.us_verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us_verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.us_verifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.us_verifications.post>[0]
            options?: Parameters<typeof client.us_verifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsVerificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsZipLookupsMutationKey() {
  return ['us_zip_lookups', '/us_zip_lookups', 'POST'] as const
}

export function getPostUsZipLookupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.us_zip_lookups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.us_zip_lookups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.us_zip_lookups.post>[0]
      options?: Parameters<typeof client.us_zip_lookups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsZipLookupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us_zip_lookups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsZipLookups<
  TError = Exclude<Awaited<ReturnType<typeof client.us_zip_lookups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.us_zip_lookups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.us_zip_lookups.post>[0]
            options?: Parameters<typeof client.us_zip_lookups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsZipLookupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
