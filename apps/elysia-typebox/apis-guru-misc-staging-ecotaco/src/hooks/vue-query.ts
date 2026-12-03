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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.put>[0]
            options?: Parameters<typeof client.accounts.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.post>[0]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.password.post>[0]
            options?: Parameters<typeof client.accounts.password.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAccountsPaymentMethodsQueryOptions(
  options?: Parameters<typeof client.accounts.payment_methods.get>[0],
) {
  return {
    queryKey: getAccountsPaymentMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsPaymentMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.payment_methods.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.settings.post>[0]
            options?: Parameters<typeof client.accounts.settings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.sign_in.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.sign_in.post>[0]
            options?: Parameters<typeof client.accounts.sign_in.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getCatchementAreasQueryOptions(
  options?: Parameters<typeof client.catchement_areas.get>[0],
) {
  return {
    queryKey: getCatchementAreasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catchement_areas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatchementAreas<
  TData = Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catchement_areas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
          ReturnType<typeof getCatchementAreasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catchement_areas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatchementAreasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catchement_areas.get({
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

export function getCatchementAreasIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catchement_areas>[0]>,
) {
  return ['catchement_areas', '/catchement_areas/{id}', toValue(params)] as const
}

export function getCatchementAreasIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catchement_areas>[0]>,
  options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatchementAreasIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catchement_areas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catchement_areas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatchementAreasIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCatchementAreasIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catchement_areas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCreditCardsQueryKey() {
  return ['credit_cards', '/credit_cards'] as const
}

export function getCreditCardsQueryOptions(
  options?: Parameters<typeof client.credit_cards.get>[0],
) {
  return {
    queryKey: getCreditCardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credit_cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCreditCards<
  TData = Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
          ReturnType<typeof getCreditCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreditCardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credit_cards.get({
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

export function getCreditCardsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.credit_cards>[0]>,
) {
  return ['credit_cards', '/credit_cards/{id}', toValue(params)] as const
}

export function getCreditCardsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.credit_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditCardsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .credit_cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditCardsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreditCardsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .credit_cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsQueryKey() {
  return ['products', '/products'] as const
}

export function getProductsQueryOptions(options?: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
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

export function getProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{id}', toValue(params)] as const
}

export function getProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPromotionalCodesQueryKey() {
  return ['promotional_codes', '/promotional_codes'] as const
}

export function getPromotionalCodesQueryOptions(
  options?: Parameters<typeof client.promotional_codes.get>[0],
) {
  return {
    queryKey: getPromotionalCodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.promotional_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.promotional_codes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.promotional_codes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPromotionalCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.promotional_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPromotionalCodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.promotional_codes.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.promotional_codes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.promotional_codes.post>[0]
            options?: Parameters<typeof client.promotional_codes.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getRidesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>) {
  return ['rides', '/rides/{id}', toValue(params)] as const
}

export function getRidesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: Parameters<ReturnType<typeof client.rides>['get']>[0],
) {
  return {
    queryKey: computed(() => getRidesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rides(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRidesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRidesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rides(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRidesIdCancelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
) {
  return ['rides', '/rides/{id}/cancel', toValue(params)] as const
}

export function getRidesIdCancelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0],
) {
  return {
    queryKey: computed(() => getRidesIdCancelQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rides(toValue(params))
        .cancel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRidesIdCancelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRidesIdCancelQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rides(toValue(params))
          .cancel.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRidesIdCancelFeesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
) {
  return ['rides', '/rides/{id}/cancel_fees', toValue(params)] as const
}

export function getRidesIdCancelFeesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0],
) {
  return {
    queryKey: computed(() => getRidesIdCancelFeesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rides(toValue(params))
        .cancel_fees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRidesIdCancelFeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRidesIdCancelFeesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rides(toValue(params))
          .cancel_fees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRidesIdEstimateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
) {
  return ['rides', '/rides/{id}/estimate', toValue(params)] as const
}

export function getRidesIdEstimateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0],
) {
  return {
    queryKey: computed(() => getRidesIdEstimateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rides(toValue(params))
        .estimate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRidesIdEstimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRidesIdEstimateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rides(toValue(params))
          .estimate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>) {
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
      const { data, error } = await client.rides(toValue(params)).reserve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.rides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVersionQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{version}', '/{version}', toValue(params)] as const
}

export function getVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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
