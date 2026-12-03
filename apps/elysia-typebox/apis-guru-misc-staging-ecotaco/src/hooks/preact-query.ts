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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getCatchementAreasKey() {
  return ['catchement_areas'] as const
}

export function getCreditCardsKey() {
  return ['credit_cards'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getPromotionalCodesKey() {
  return ['promotional_codes'] as const
}

export function getRidesKey() {
  return ['rides'] as const
}

export function getVersionKey() {
  return ['{version}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountsMutationKey() {
  return ['accounts', '/accounts', 'PUT'] as const
}

export function getPutAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.put>[0]
      options?: Parameters<typeof client.accounts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.put>[0]
          options?: Parameters<typeof client.accounts.put>[1]
        },
        TOnMutateResult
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
      body?: Parameters<typeof client.accounts.post>[0]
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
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

export function getPostAccountsPasswordMutationKey() {
  return ['accounts', '/accounts/password', 'POST'] as const
}

export function getPostAccountsPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.password.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.password.post>[0]
      options?: Parameters<typeof client.accounts.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.password.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.password.post>[0]
          options?: Parameters<typeof client.accounts.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsPaymentMethodsQueryKey() {
  return ['accounts', '/accounts/payment_methods'] as const
}

export function getAccountsPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.payment_methods.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.payment_methods.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsPaymentMethodsQueryKey>
  >({
    queryKey: getAccountsPaymentMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsSettingsMutationKey() {
  return ['accounts', '/accounts/settings', 'POST'] as const
}

export function getPostAccountsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.settings.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.settings.post>[0]
      options?: Parameters<typeof client.accounts.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.settings.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.settings.post>[0]
          options?: Parameters<typeof client.accounts.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsSignInMutationKey() {
  return ['accounts', '/accounts/sign_in', 'POST'] as const
}

export function getPostAccountsSignInMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.sign_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.sign_in.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.sign_in.post>[0]
      options?: Parameters<typeof client.accounts.sign_in.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsSignInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.sign_in.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsSignIn<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.sign_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.sign_in.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.sign_in.post>[0]
          options?: Parameters<typeof client.accounts.sign_in.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsSignInMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountsUpdatePasswordMutationKey() {
  return ['accounts', '/accounts/update_password', 'PUT'] as const
}

export function getPutAccountsUpdatePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.update_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.update_password.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.update_password.put>[0]
      options?: Parameters<typeof client.accounts.update_password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsUpdatePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.update_password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsUpdatePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.update_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.update_password.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.update_password.put>[0]
          options?: Parameters<typeof client.accounts.update_password.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsUpdatePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAddressesPlacesAutocompleteMutationKey() {
  return ['addresses', '/addresses/places_autocomplete', 'POST'] as const
}

export function getPostAddressesPlacesAutocompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.places_autocomplete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.addresses.places_autocomplete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.addresses.places_autocomplete.post>[0]
      options?: Parameters<typeof client.addresses.places_autocomplete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesPlacesAutocompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.places_autocomplete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddressesPlacesAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.places_autocomplete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.addresses.places_autocomplete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.addresses.places_autocomplete.post>[0]
          options?: Parameters<typeof client.addresses.places_autocomplete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddressesPlacesAutocompleteMutationOptions<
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

export function getPostAddressesPlacesDetailsMutationKey() {
  return ['addresses', '/addresses/places_details', 'POST'] as const
}

export function getPostAddressesPlacesDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.places_details.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.addresses.places_details.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.addresses.places_details.post>[0]
      options?: Parameters<typeof client.addresses.places_details.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesPlacesDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.places_details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddressesPlacesDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.places_details.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.addresses.places_details.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.addresses.places_details.post>[0]
          options?: Parameters<typeof client.addresses.places_details.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddressesPlacesDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatchementAreasQueryKey() {
  return ['catchement_areas', '/catchement_areas'] as const
}

export function getCatchementAreasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catchement_areas.get>>['error'], null>,
>(options?: Parameters<typeof client.catchement_areas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatchementAreasQueryKey>
  >({
    queryKey: getCatchementAreasQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catchement_areas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatchementAreas<
  TData = Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catchement_areas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatchementAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catchement_areas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatchementAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatchementAreas<
  TData = Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catchement_areas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatchementAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catchement_areas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatchementAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCatchementAreasIdQueryKey(
  params: Parameters<typeof client.catchement_areas>[0],
) {
  return ['catchement_areas', '/catchement_areas/{id}', params] as const
}

export function getCatchementAreasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catchement_areas>[0],
  options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatchementAreasIdQueryKey>
  >({
    queryKey: getCatchementAreasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catchement_areas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatchementAreasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catchement_areas>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatchementAreasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatchementAreasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatchementAreasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catchement_areas>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatchementAreasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatchementAreasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreditCardsQueryKey() {
  return ['credit_cards', '/credit_cards'] as const
}

export function getCreditCardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_cards.get>>['error'], null>,
>(options?: Parameters<typeof client.credit_cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditCardsQueryKey>
  >({
    queryKey: getCreditCardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credit_cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCreditCards<
  TData = Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditCards<
  TData = Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCreditCardsIdQueryKey(params: Parameters<typeof client.credit_cards>[0]) {
  return ['credit_cards', '/credit_cards/{id}', params] as const
}

export function getCreditCardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_cards>[0],
  options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditCardsIdQueryKey>
  >({
    queryKey: getCreditCardsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .credit_cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCreditCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditCardsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditCardsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductsQueryKey() {
  return ['products', '/products'] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductsIdQueryKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{id}', params] as const
}

export function getProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsIdQueryKey>
  >({
    queryKey: getProductsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPromotionalCodesQueryKey() {
  return ['promotional_codes', '/promotional_codes'] as const
}

export function getPromotionalCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotional_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.get>>['error'], null>,
>(options?: Parameters<typeof client.promotional_codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.promotional_codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionalCodesQueryKey>
  >({
    queryKey: getPromotionalCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotional_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePromotionalCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotional_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotional_codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionalCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.promotional_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPromotionalCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePromotionalCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotional_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotional_codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionalCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.promotional_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPromotionalCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPromotionalCodesMutationKey() {
  return ['promotional_codes', '/promotional_codes', 'POST'] as const
}

export function getPostPromotionalCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.promotional_codes.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.promotional_codes.post>[0]
      options?: Parameters<typeof client.promotional_codes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromotionalCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.promotional_codes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPromotionalCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.promotional_codes.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.promotional_codes.post>[0]
          options?: Parameters<typeof client.promotional_codes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPromotionalCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRidesIdQueryKey(params: Parameters<typeof client.rides>[0]) {
  return ['rides', '/rides/{id}', params] as const
}

export function getRidesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rides>[0],
  options?: Parameters<ReturnType<typeof client.rides>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRidesIdQueryKey>
  >({
    queryKey: getRidesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rides(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRidesIdCancelQueryKey(params: Parameters<typeof client.rides>[0]) {
  return ['rides', '/rides/{id}/cancel', params] as const
}

export function getRidesIdCancelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRidesIdCancelQueryKey>
  >({
    queryKey: getRidesIdCancelQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rides(params)
        .cancel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRidesIdCancel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdCancelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRidesIdCancelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRidesIdCancel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdCancelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRidesIdCancelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRidesIdCancelFeesQueryKey(params: Parameters<typeof client.rides>[0]) {
  return ['rides', '/rides/{id}/cancel_fees', params] as const
}

export function getRidesIdCancelFeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRidesIdCancelFeesQueryKey>
  >({
    queryKey: getRidesIdCancelFeesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rides(params)
        .cancel_fees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRidesIdCancelFees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdCancelFeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRidesIdCancelFeesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRidesIdCancelFees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdCancelFeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRidesIdCancelFeesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRidesIdEstimateQueryKey(params: Parameters<typeof client.rides>[0]) {
  return ['rides', '/rides/{id}/estimate', params] as const
}

export function getRidesIdEstimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRidesIdEstimateQueryKey>
  >({
    queryKey: getRidesIdEstimateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rides(params)
        .estimate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRidesIdEstimate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRidesIdEstimateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRidesIdEstimate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRidesIdEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRidesIdEstimateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRidesIdReserveMutationKey() {
  return ['rides', '/rides/{id}/reserve', 'POST'] as const
}

export function getPostRidesIdReserveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['reserve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rides>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rides>['reserve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rides>['reserve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.rides>['reserve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRidesIdReserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rides(params).reserve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRidesIdReserve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['reserve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rides>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rides>['reserve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rides>['reserve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.rides>['reserve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRidesIdReserveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionQueryKey(params: Parameters<typeof client>[0]) {
  return ['{version}', '/{version}', params] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
