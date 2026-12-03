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

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(),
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
      queryKey: getAccountsQueryKey(),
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

export function getAddressesQueryKey(options?: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function getAddressesQueryOptions(options?: Parameters<typeof client.addresses.get>[0]) {
  return {
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          ReturnType<typeof getAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addresses.get({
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

export function usePostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAddressesAdrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
) {
  return ['addresses', '/addresses/{adr_id}', toValue(params)] as const
}

export function getAddressesAdrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAdrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAddressesAdrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAdrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAddressesAdrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>) {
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
      const { data, error } = await client.addresses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAddressesAdrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAddressesAdrIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>) {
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
      const { data, error } = await client.bank_accounts(toValue(params)).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBankAccountsBankIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankAccountsBankIdVerifyMutationOptions<TError, TOnMutateResult>(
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

export function getBankAccountsBankIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>,
) {
  return ['bank_accounts', '/bank_accounts/{bank_id}', toValue(params)] as const
}

export function getBankAccountsBankIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.bank_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getBankAccountsBankIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bank_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccountsBankId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankAccountsBankIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bank_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBankAccountsBankIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bank_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>) {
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
      const { data, error } = await client.bank_accounts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBankAccountsBankId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bank_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBankAccountsBankIdMutationOptions<TError, TOnMutateResult>(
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

export function getBankAccountsQueryKey(options?: Parameters<typeof client.bank_accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bank_accounts', '/bank_accounts', keyArgs] as const
}

export function getBankAccountsQueryOptions(
  options?: Parameters<typeof client.bank_accounts.get>[0],
) {
  return {
    queryKey: getBankAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bank_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bank_accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bank_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBankAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bank_accounts.get({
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

export function usePostBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.bank_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bank_accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bank_accounts.post>[0]
            options?: Parameters<typeof client.bank_accounts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingGroupsBgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
) {
  return ['billing_groups', '/billing_groups/{bg_id}', toValue(params)] as const
}

export function getBillingGroupsBgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillingGroupsBgIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billing_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBillingGroupsBgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillingGroupsBgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBillingGroupsBgIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billing_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>) {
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
      const { data, error } = await client.billing_groups(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingGroupsBgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingGroupsBgIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingGroupsQueryKey(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing_groups', '/billing_groups', keyArgs] as const
}

export function getBillingGroupsQueryOptions(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  return {
    queryKey: getBillingGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billing_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getBillingGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillingGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billing_groups.get({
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

export function usePostBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.billing_groups.post>[0]
            options?: Parameters<typeof client.billing_groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookletsBookletIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.booklets>[0]>,
) {
  return ['booklets', '/booklets/{booklet_id}', toValue(params)] as const
}

export function getBookletsBookletIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.booklets>[0]>,
  options?: Parameters<ReturnType<typeof client.booklets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBookletsBookletIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .booklets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookletsBookletId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.booklets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.booklets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookletsBookletIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.booklets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookletsBookletIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .booklets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.booklets>[0]>) {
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
      const { data, error } = await client.booklets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookletsBookletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.booklets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.booklets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBookletsBookletIdMutationOptions<TError, TOnMutateResult>(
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

export function getBookletsQueryKey(options?: Parameters<typeof client.booklets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booklets', '/booklets', keyArgs] as const
}

export function getBookletsQueryOptions(options?: Parameters<typeof client.booklets.get>[0]) {
  return {
    queryKey: getBookletsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booklets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBooklets<
  TData = Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.booklets.get>>, { error: null }>['data'],
          ReturnType<typeof getBookletsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.booklets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookletsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booklets.get({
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

export function usePostBooklets<
  TError = Exclude<Awaited<ReturnType<typeof client.booklets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.booklets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.booklets.post>[0]
            options?: Parameters<typeof client.booklets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookletsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBuckslipsQueryKey(options?: Parameters<typeof client.buckslips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckslips', '/buckslips', keyArgs] as const
}

export function getBuckslipsQueryOptions(options?: Parameters<typeof client.buckslips.get>[0]) {
  return {
    queryKey: getBuckslipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.buckslips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBuckslips<
  TData = Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.buckslips.get>>, { error: null }>['data'],
          ReturnType<typeof getBuckslipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckslips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBuckslipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.buckslips.get({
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

export function usePostBuckslips<
  TError = Exclude<Awaited<ReturnType<typeof client.buckslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.buckslips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.buckslips.post>[0]
            options?: Parameters<typeof client.buckslips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuckslipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBuckslipsBuckslipIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
) {
  return ['buckslips', '/buckslips/{buckslip_id}', toValue(params)] as const
}

export function getBuckslipsBuckslipIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: Parameters<ReturnType<typeof client.buckslips>['get']>[0],
) {
  return {
    queryKey: computed(() => getBuckslipsBuckslipIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckslips(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBuckslipsBuckslipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuckslipsBuckslipIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckslips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBuckslipsBuckslipIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckslips(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>) {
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
      const { data, error } = await client.buckslips(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBuckslipsBuckslipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBuckslipsBuckslipIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchBuckslipsBuckslipIdMutationKey() {
  return ['buckslips', '/buckslips/{buckslip_id}', 'PATCH'] as const
}

export function getPatchBuckslipsBuckslipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>) {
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
      const { data, error } = await client.buckslips(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBuckslipsBuckslipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBuckslipsBuckslipIdMutationOptions<TError, TOnMutateResult>(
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

export function getBuckslipsBuckslipIdOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckslips', '/buckslips/{buckslip_id}/orders', toValue(params), keyArgs] as const
}

export function getBuckslipsBuckslipIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getBuckslipsBuckslipIdOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckslips(toValue(params))
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBuckslipsBuckslipIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuckslipsBuckslipIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckslips>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBuckslipsBuckslipIdOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckslips(toValue(params))
          .orders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>) {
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
      const { data, error } = await client.buckslips(toValue(params)).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuckslipsBuckslipIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckslips>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckslips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuckslipsBuckslipIdOrdersMutationOptions<TError, TOnMutateResult>(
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

export function usePostBulkUsVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkUsVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBulkIntlVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkIntlVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsQueryKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function getCampaignsQueryOptions(options?: Parameters<typeof client.campaigns.get>[0]) {
  return {
    queryKey: getCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          ReturnType<typeof getCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.get({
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

export function usePostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.campaigns.post>[0]
            options?: Parameters<typeof client.campaigns.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsCmpIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
) {
  return ['campaigns', '/campaigns/{cmp_id}', toValue(params)] as const
}

export function getCampaignsCmpIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getCampaignsCmpIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .campaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsCmpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsCmpIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCampaignsCmpIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .campaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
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
      const { data, error } = await client.campaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignsCmpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCampaignsCmpIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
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
      const { data, error } = await client.campaigns(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsCmpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCampaignsCmpIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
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
      const { data, error } = await client.campaigns(toValue(params)).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsCmpIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsCmpIdSendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsQueryKey(options?: Parameters<typeof client.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards', keyArgs] as const
}

export function getCardsQueryOptions(options?: Parameters<typeof client.cards.get>[0]) {
  return {
    queryKey: getCardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cards.get({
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

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cards.post>[0]
            options?: Parameters<typeof client.cards.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
) {
  return ['cards', '/cards/{card_id}', toValue(params)] as const
}

export function getCardsCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsCardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsCardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'POST'] as const
}

export function getPostCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsCardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'DELETE'] as const
}

export function getDeleteCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCardsCardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{card_id}/orders', toValue(params), keyArgs] as const
}

export function getCardsCardIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsCardIdOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsCardIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsCardIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsCardIdOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .orders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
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
      const { data, error } = await client.cards(toValue(params)).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsCardIdOrdersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecksQueryKey(options?: Parameters<typeof client.checks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checks', '/checks', keyArgs] as const
}

export function getChecksQueryOptions(options?: Parameters<typeof client.checks.get>[0]) {
  return {
    queryKey: getChecksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChecks<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
          ReturnType<typeof getChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChecksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.checks.get({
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

export function usePostChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checks.post>[0]
            options?: Parameters<typeof client.checks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecksChkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
) {
  return ['checks', '/checks/{chk_id}', toValue(params)] as const
}

export function getChecksChkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.checks>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecksChkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChecksChkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecksChkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChecksChkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteChecksChkIdMutationKey() {
  return ['checks', '/checks/{chk_id}', 'DELETE'] as const
}

export function getDeleteChecksChkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>) {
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
      const { data, error } = await client.checks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecksChkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChecksChkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.creatives.post>[0]
            options?: Parameters<typeof client.creatives.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreativesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCreativesCrvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
) {
  return ['creatives', '/creatives/{crv_id}', toValue(params)] as const
}

export function getCreativesCrvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  options?: Parameters<ReturnType<typeof client.creatives>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreativesCrvIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .creatives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCreativesCrvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.creatives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreativesCrvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.creatives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreativesCrvIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .creatives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>) {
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
      const { data, error } = await client.creatives(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCreativesCrvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.creatives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCreativesCrvIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostIdentityValidation<
  TError = Exclude<Awaited<ReturnType<typeof client.identity_validation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdentityValidationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInformedDeliveryCampaignsQueryKey() {
  return ['informed_delivery_campaigns', '/informed_delivery_campaigns'] as const
}

export function getInformedDeliveryCampaignsQueryOptions(
  options?: Parameters<typeof client.informed_delivery_campaigns.get>[0],
) {
  return {
    queryKey: getInformedDeliveryCampaignsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.informed_delivery_campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInformedDeliveryCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.informed_delivery_campaigns.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInformedDeliveryCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.informed_delivery_campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInformedDeliveryCampaignsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.informed_delivery_campaigns.get({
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

export function usePostInformedDeliveryCampaigns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.informed_delivery_campaigns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInformedDeliveryCampaignsMutationOptions<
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

export function getInformedDeliveryCampaignsUspsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.informed_delivery_campaigns>[0]>,
) {
  return [
    'informed_delivery_campaigns',
    '/informed_delivery_campaigns/{usps_campaign_id}',
    toValue(params),
  ] as const
}

export function getInformedDeliveryCampaignsUspsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.informed_delivery_campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getInformedDeliveryCampaignsUspsCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .informed_delivery_campaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInformedDeliveryCampaignsUspsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.informed_delivery_campaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInformedDeliveryCampaignsUspsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.informed_delivery_campaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInformedDeliveryCampaignsUspsCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .informed_delivery_campaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.informed_delivery_campaigns>[0]>) {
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
      const { data, error } = await client
        .informed_delivery_campaigns(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInformedDeliveryCampaignsUspsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.informed_delivery_campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.informed_delivery_campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInformedDeliveryCampaignsUspsCampaignIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostIntlVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.intl_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntlVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLettersLtrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.letters>[0]>,
) {
  return ['letters', '/letters/{ltr_id}', toValue(params)] as const
}

export function getLettersLtrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.letters>[0]>,
  options?: Parameters<ReturnType<typeof client.letters>['get']>[0],
) {
  return {
    queryKey: computed(() => getLettersLtrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .letters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLettersLtrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.letters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.letters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLettersLtrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.letters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLettersLtrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .letters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLettersLtrIdMutationKey() {
  return ['letters', '/letters/{ltr_id}', 'DELETE'] as const
}

export function getDeleteLettersLtrIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.letters>[0]>) {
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
      const { data, error } = await client.letters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLettersLtrId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.letters>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.letters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLettersLtrIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLettersQueryKey(options?: Parameters<typeof client.letters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['letters', '/letters', keyArgs] as const
}

export function getLettersQueryOptions(options?: Parameters<typeof client.letters.get>[0]) {
  return {
    queryKey: getLettersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.letters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLetters<
  TData = Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.letters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.letters.get>>, { error: null }>['data'],
          ReturnType<typeof getLettersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.letters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLettersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.letters.get({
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

export function usePostLetters<
  TError = Exclude<Awaited<ReturnType<typeof client.letters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.letters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.letters.post>[0]
            options?: Parameters<typeof client.letters.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLettersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostcardsPscIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postcards>[0]>,
) {
  return ['postcards', '/postcards/{psc_id}', toValue(params)] as const
}

export function getPostcardsPscIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postcards>[0]>,
  options?: Parameters<ReturnType<typeof client.postcards>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostcardsPscIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postcards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePostcardsPscId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.postcards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostcardsPscIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostcardsPscIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postcards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postcards>[0]>) {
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
      const { data, error } = await client.postcards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostcardsPscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postcards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.postcards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePostcardsPscIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostcardsQueryKey(options?: Parameters<typeof client.postcards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postcards', '/postcards', keyArgs] as const
}

export function getPostcardsQueryOptions(options?: Parameters<typeof client.postcards.get>[0]) {
  return {
    queryKey: getPostcardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.postcards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostcards<
  TData = Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.postcards.get>>, { error: null }>['data'],
          ReturnType<typeof getPostcardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postcards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostcardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.postcards.get({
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

export function usePostPostcards<
  TError = Exclude<Awaited<ReturnType<typeof client.postcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.postcards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.postcards.post>[0]
            options?: Parameters<typeof client.postcards.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostcardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQrCodeAnalyticsQueryKey(
  options?: Parameters<typeof client.qr_code_analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qr_code_analytics', '/qr_code_analytics', keyArgs] as const
}

export function getQrCodeAnalyticsQueryOptions(
  options?: Parameters<typeof client.qr_code_analytics.get>[0],
) {
  return {
    queryKey: getQrCodeAnalyticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qr_code_analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQrCodeAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr_code_analytics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.qr_code_analytics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQrCodeAnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qr_code_analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQrCodeAnalyticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qr_code_analytics.get({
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

export function getDomainsDomainIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{domain_id}', toValue(params)] as const
}

export function getDomainsDomainIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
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
      const { data, error } = await client.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainsDomainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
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

export function usePostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinksLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>,
) {
  return ['links', '/links/{link_id}', toValue(params)] as const
}

export function getLinksLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>,
  options?: Parameters<ReturnType<typeof client.links>['get']>[0],
) {
  return {
    queryKey: computed(() => getLinksLinkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .links(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinksLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.links>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinksLinkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLinksLinkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .links(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLinksLinkIdMutationKey() {
  return ['links', '/links/{link_id}', 'DELETE'] as const
}

export function getDeleteLinksLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>) {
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
      const { data, error } = await client.links(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLinksLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLinksLinkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLinksLinkIdMutationKey() {
  return ['links', '/links/{link_id}', 'PATCH'] as const
}

export function getPatchLinksLinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>) {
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
      const { data, error } = await client.links(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLinksLinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.links>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.links>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLinksLinkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinksQueryKey(options?: Parameters<typeof client.links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['links', '/links', keyArgs] as const
}

export function getLinksQueryOptions(options?: Parameters<typeof client.links.get>[0]) {
  return {
    queryKey: getLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
          ReturnType<typeof getLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.links.get({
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

export function usePostLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.links.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.links.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.links.post>[0]
            options?: Parameters<typeof client.links.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourceProofsResPrfIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_proofs>[0]>,
) {
  return ['resource_proofs', '/resource_proofs/{res_prf_id}', toValue(params)] as const
}

export function getResourceProofsResPrfIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_proofs>[0]>,
  options?: Parameters<ReturnType<typeof client.resource_proofs>['get']>[0],
) {
  return {
    queryKey: computed(() => getResourceProofsResPrfIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .resource_proofs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useResourceProofsResPrfId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_proofs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourceProofsResPrfIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resource_proofs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getResourceProofsResPrfIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .resource_proofs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.resource_proofs>[0]>) {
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
      const { data, error } = await client.resource_proofs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchResourceProofsResPrfId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_proofs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_proofs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchResourceProofsResPrfIdMutationOptions<TError, TOnMutateResult>(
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

export function usePostResourceProofs<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_proofs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resource_proofs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resource_proofs.post>[0]
            options?: Parameters<typeof client.resource_proofs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourceProofsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfMailersSfmIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self_mailers>[0]>,
) {
  return ['self_mailers', '/self_mailers/{sfm_id}', toValue(params)] as const
}

export function getSelfMailersSfmIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self_mailers>[0]>,
  options?: Parameters<ReturnType<typeof client.self_mailers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfMailersSfmIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .self_mailers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfMailersSfmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self_mailers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self_mailers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfMailersSfmIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self_mailers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfMailersSfmIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .self_mailers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.self_mailers>[0]>) {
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
      const { data, error } = await client.self_mailers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfMailersSfmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self_mailers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self_mailers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSelfMailersSfmIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfMailersQueryKey(options?: Parameters<typeof client.self_mailers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self_mailers', '/self_mailers', keyArgs] as const
}

export function getSelfMailersQueryOptions(
  options?: Parameters<typeof client.self_mailers.get>[0],
) {
  return {
    queryKey: getSelfMailersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self_mailers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfMailers<
  TData = Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self_mailers.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfMailersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self_mailers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfMailersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self_mailers.get({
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

export function usePostSelfMailers<
  TError = Exclude<Awaited<ReturnType<typeof client.self_mailers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self_mailers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self_mailers.post>[0]
            options?: Parameters<typeof client.self_mailers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfMailersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSnapPacksSnapPackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.snap_packs>[0]>,
) {
  return ['snap_packs', '/snap_packs/{snap_pack_id}', toValue(params)] as const
}

export function getSnapPacksSnapPackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.snap_packs>[0]>,
  options?: Parameters<ReturnType<typeof client.snap_packs>['get']>[0],
) {
  return {
    queryKey: computed(() => getSnapPacksSnapPackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .snap_packs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSnapPacksSnapPackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snap_packs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snap_packs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSnapPacksSnapPackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snap_packs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSnapPacksSnapPackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .snap_packs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.snap_packs>[0]>) {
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
      const { data, error } = await client.snap_packs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSnapPacksSnapPackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snap_packs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snap_packs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSnapPacksSnapPackIdMutationOptions<TError, TOnMutateResult>(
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

export function getSnapPacksQueryKey(options?: Parameters<typeof client.snap_packs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snap_packs', '/snap_packs', keyArgs] as const
}

export function getSnapPacksQueryOptions(options?: Parameters<typeof client.snap_packs.get>[0]) {
  return {
    queryKey: getSnapPacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.snap_packs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSnapPacks<
  TData = Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.snap_packs.get>>, { error: null }>['data'],
          ReturnType<typeof getSnapPacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snap_packs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSnapPacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.snap_packs.get({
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

export function usePostSnapPacks<
  TError = Exclude<Awaited<ReturnType<typeof client.snap_packs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.snap_packs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.snap_packs.post>[0]
            options?: Parameters<typeof client.snap_packs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSnapPacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesTmplIdVersionsVrsnIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
) {
  return [
    'templates',
    '/templates/{tmpl_id}/versions/{vrsn_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTemplatesTmplIdVersionsVrsnIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTmplIdVersionsVrsnIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTmplIdVersionsVrsnId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTmplIdVersionsVrsnIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTmplIdVersionsVrsnIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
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
      const { data, error } = await client
        .templates(toValue(params))
        .versions(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTmplIdVersionsVrsnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTmplIdVersionsVrsnIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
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
      const { data, error } = await client
        .templates(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesTmplIdVersionsVrsnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTmplIdVersionsVrsnIdMutationOptions<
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

export function getTemplatesTmplIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{tmpl_id}/versions', toValue(params), keyArgs] as const
}

export function getTemplatesTmplIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTmplIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTmplIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTmplIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTmplIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTmplIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTmplIdVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getTemplatesTmplIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{tmpl_id}', toValue(params)] as const
}

export function getTemplatesTmplIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTmplIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTmplId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTmplIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTmplIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTemplatesTmplIdMutationKey() {
  return ['templates', '/templates/{tmpl_id}', 'POST'] as const
}

export function getPostTemplatesTmplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTmplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTmplIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesTmplId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTmplIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions(options?: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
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

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUploadsQueryKey(options?: Parameters<typeof client.uploads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uploads', '/uploads', keyArgs] as const
}

export function getUploadsQueryOptions(options?: Parameters<typeof client.uploads.get>[0]) {
  return {
    queryKey: getUploadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUploads<
  TData = Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.uploads.get>>, { error: null }>['data'],
          ReturnType<typeof getUploadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUploadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.uploads.get({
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

export function usePostUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.uploads.post>[0]
            options?: Parameters<typeof client.uploads.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUploadsUplIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
) {
  return ['uploads', '/uploads/{upl_id}', toValue(params)] as const
}

export function getUploadsUplIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: Parameters<ReturnType<typeof client.uploads>['get']>[0],
) {
  return {
    queryKey: computed(() => getUploadsUplIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .uploads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUploadsUplId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUploadsUplIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUploadsUplIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .uploads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUploadsUplIdMutationKey() {
  return ['uploads', '/uploads/{upl_id}', 'DELETE'] as const
}

export function getDeleteUploadsUplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>) {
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
      const { data, error } = await client.uploads(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUploadsUplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUploadsUplIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUploadsUplIdMutationKey() {
  return ['uploads', '/uploads/{upl_id}', 'PATCH'] as const
}

export function getPatchUploadsUplIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>) {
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
      const { data, error } = await client.uploads(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUploadsUplId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUploadsUplIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>) {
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
      const { data, error } = await client.uploads(toValue(params)).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsUplIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsUplIdFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>) {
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
      const { data, error } = await client.uploads(toValue(params)).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsUplIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsUplIdExportsMutationOptions<TError, TOnMutateResult>(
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

export function getUploadsUplIdReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
) {
  return ['uploads', '/uploads/{upl_id}/report', toValue(params)] as const
}

export function getUploadsUplIdReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: Parameters<ReturnType<typeof client.uploads>['report']['get']>[0],
) {
  return {
    queryKey: computed(() => getUploadsUplIdReportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .uploads(toValue(params))
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUploadsUplIdReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['report']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUploadsUplIdReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUploadsUplIdReportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .uploads(toValue(params))
          .report.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUploadsUplIdExportsExIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.uploads>['exports']>[0]>,
) {
  return [
    'uploads',
    '/uploads/{upl_id}/exports/{ex_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUploadsUplIdExportsExIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.uploads>['exports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUploadsUplIdExportsExIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .uploads(toValue(params))
        .exports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUploadsUplIdExportsExId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uploads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.uploads>['exports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUploadsUplIdExportsExIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.uploads>['exports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUploadsUplIdExportsExIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .uploads(toValue(params))
          .exports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostUsAutocompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.us_autocompletions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsAutocompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsReverseGeocodeLookups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.us_reverse_geocode_lookups.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsReverseGeocodeLookupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.us_verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsZipLookups<
  TError = Exclude<Awaited<ReturnType<typeof client.us_zip_lookups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.us_zip_lookups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.us_zip_lookups.post>[0]
            options?: Parameters<typeof client.us_zip_lookups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsZipLookupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
