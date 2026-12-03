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

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.put>[0]
            options?: Parameters<typeof client.accounts.put>[1]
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
    const mutationDefaults = getPutAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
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
    const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountsPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountsPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.payment_methods.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.payment_methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsPaymentMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.payment_methods.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountsSignIn<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.sign_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsSignInMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAccountsUpdatePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.update_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsUpdatePasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAddressesPlacesAutocomplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.places_autocomplete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressesPlacesAutocompleteMutationOptions<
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

export function createPostAddressesPlacesDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.places_details.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressesPlacesDetailsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCatchementAreas<
  TData = Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catchement_areas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.catchement_areas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCatchementAreasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catchement_areas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatchementAreasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCatchementAreasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catchement_areas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catchement_areas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatchementAreasIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catchement_areas>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatchementAreasIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCreditCards<
  TData = Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_cards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.credit_cards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreditCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_cards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreditCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCreditCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.credit_cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credit_cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCreditCardsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_cards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreditCardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPromotionalCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotional_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.promotional_codes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPromotionalCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.promotional_codes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPromotionalCodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPromotionalCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.promotional_codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPromotionalCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRidesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRidesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createRidesIdCancel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRidesIdCancelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRidesIdCancelQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createRidesIdCancelFees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['cancel_fees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRidesIdCancelFeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['cancel_fees']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRidesIdCancelFeesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createRidesIdEstimate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rides>['estimate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRidesIdEstimateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rides>['estimate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRidesIdEstimateQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostRidesIdReserve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rides>['reserve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rides>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRidesIdReserveMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createVersion<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
