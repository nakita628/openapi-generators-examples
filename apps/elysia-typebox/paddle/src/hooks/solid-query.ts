import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAdjustmentsKey() {
  return ['adjustments'] as const
}

export function getCheckoutDomainsKey() {
  return ['checkout-domains'] as const
}

export function getClientTokensKey() {
  return ['client-tokens'] as const
}

export function getCountriesKey() {
  return ['countries'] as const
}

export function getCurrenciesKey() {
  return ['currencies'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getDiscountGroupsKey() {
  return ['discount-groups'] as const
}

export function getDiscountsKey() {
  return ['discounts'] as const
}

export function getEventTypesKey() {
  return ['event-types'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNotificationSettingsKey() {
  return ['notification-settings'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPricesKey() {
  return ['prices'] as const
}

export function getPricingPreviewKey() {
  return ['pricing-preview'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSimulationTypesKey() {
  return ['simulation-types'] as const
}

export function getSimulationsKey() {
  return ['simulations'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getVerificationsKey() {
  return ['verifications'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchAccountMutationKey() {
  return ['account', '/account', 'PATCH'] as const
}

export function getPatchAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.patch>[0]
      options?: Parameters<typeof client.account.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.patch>[0]
            options?: Parameters<typeof client.account.patch>[1]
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
    const mutationDefaults = getPatchAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomersCustomerIdAddressesQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customer_id}/addresses', params, keyArgs] as const
}

export function getCustomersCustomerIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdAddressesQueryKey>
  >({
    queryKey: getCustomersCustomerIdAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCustomersCustomerIdAddressesMutationKey() {
  return ['customers', '/customers/{customer_id}/addresses', 'POST'] as const
}

export function getPostCustomersCustomerIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['addresses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersCustomerIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomersCustomerIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['addresses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['addresses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['addresses']['post']>[1]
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
    const mutationDefaults = getPostCustomersCustomerIdAddressesMutationOptions<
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

export function getCustomersCustomerIdAddressesAddressIdQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['addresses']>[0],
) {
  return ['customers', '/customers/{customer_id}/addresses/{address_id}', params, params2] as const
}

export function getCustomersCustomerIdAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['addresses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdAddressesAddressIdQueryKey>
  >({
    queryKey: getCustomersCustomerIdAddressesAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .addresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['addresses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdAddressesAddressIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['addresses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchCustomersCustomerIdAddressesAddressIdMutationKey() {
  return ['customers', '/customers/{customer_id}/addresses/{address_id}', 'PATCH'] as const
}

export function getPatchCustomersCustomerIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomersCustomerIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).addresses(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCustomersCustomerIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['addresses']>['patch']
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
    const mutationDefaults = getPatchCustomersCustomerIdAddressesAddressIdMutationOptions<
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

export function getAdjustmentsQueryKey(options?: Parameters<typeof client.adjustments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adjustments', '/adjustments', keyArgs] as const
}

export function getAdjustmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adjustments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adjustments.get>>['error'], null>,
>(options?: Parameters<typeof client.adjustments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adjustments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdjustmentsQueryKey>
  >({
    queryKey: getAdjustmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adjustments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdjustments<
  TData = Extract<Awaited<ReturnType<typeof client.adjustments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adjustments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.adjustments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdjustmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adjustments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdjustmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdjustmentsMutationKey() {
  return ['adjustments', '/adjustments', 'POST'] as const
}

export function getPostAdjustmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.adjustments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.adjustments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.adjustments.post>[0]
      options?: Parameters<typeof client.adjustments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdjustmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adjustments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdjustments<
  TError = Exclude<Awaited<ReturnType<typeof client.adjustments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.adjustments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.adjustments.post>[0]
            options?: Parameters<typeof client.adjustments.post>[1]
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
    const mutationDefaults = getPostAdjustmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdjustmentsAdjustmentIdCreditNoteQueryKey(
  params: Parameters<typeof client.adjustments>[0],
  options?: Parameters<ReturnType<typeof client.adjustments>['credit-note']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adjustments', '/adjustments/{adjustment_id}/credit-note', params, keyArgs] as const
}

export function getAdjustmentsAdjustmentIdCreditNoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adjustments>[0],
  options?: Parameters<ReturnType<typeof client.adjustments>['credit-note']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdjustmentsAdjustmentIdCreditNoteQueryKey>
  >({
    queryKey: getAdjustmentsAdjustmentIdCreditNoteQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adjustments(params)
        ['credit-note'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdjustmentsAdjustmentIdCreditNote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adjustments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adjustments>['credit-note']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdjustmentsAdjustmentIdCreditNoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adjustments>['credit-note']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdjustmentsAdjustmentIdCreditNoteQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSettingsBalanceCurrencyQueryKey() {
  return ['settings', '/settings/balance-currency'] as const
}

export function getSettingsBalanceCurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['balance-currency']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsBalanceCurrencyQueryKey>
  >({
    queryKey: getSettingsBalanceCurrencyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['balance-currency'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsBalanceCurrency<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['balance-currency']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsBalanceCurrencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['balance-currency']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsBalanceCurrencyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsBalanceCurrencyMutationKey() {
  return ['settings', '/settings/balance-currency', 'PATCH'] as const
}

export function getPatchSettingsBalanceCurrencyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['balance-currency']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['balance-currency']['patch']>[0]
      options?: Parameters<(typeof client.settings)['balance-currency']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsBalanceCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['balance-currency'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsBalanceCurrency<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['balance-currency']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['balance-currency']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['balance-currency']['patch']>[0]
            options?: Parameters<(typeof client.settings)['balance-currency']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsBalanceCurrencyMutationOptions<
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

export function getCustomersCustomerIdBusinessesQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['businesses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customer_id}/businesses', params, keyArgs] as const
}

export function getCustomersCustomerIdBusinessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['businesses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdBusinessesQueryKey>
  >({
    queryKey: getCustomersCustomerIdBusinessesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .businesses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdBusinesses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdBusinessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['businesses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdBusinessesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCustomersCustomerIdBusinessesMutationKey() {
  return ['customers', '/customers/{customer_id}/businesses', 'POST'] as const
}

export function getPostCustomersCustomerIdBusinessesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['businesses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['businesses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersCustomerIdBusinessesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).businesses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomersCustomerIdBusinesses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['businesses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['businesses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['businesses']['post']>[1]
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
    const mutationDefaults = getPostCustomersCustomerIdBusinessesMutationOptions<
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

export function getCustomersCustomerIdBusinessesBusinessIdQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['businesses']>[0],
) {
  return [
    'customers',
    '/customers/{customer_id}/businesses/{business_id}',
    params,
    params2,
  ] as const
}

export function getCustomersCustomerIdBusinessesBusinessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['businesses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdBusinessesBusinessIdQueryKey>
  >({
    queryKey: getCustomersCustomerIdBusinessesBusinessIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .businesses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdBusinessesBusinessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['businesses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdBusinessesBusinessIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['businesses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdBusinessesBusinessIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchCustomersCustomerIdBusinessesBusinessIdMutationKey() {
  return ['customers', '/customers/{customer_id}/businesses/{business_id}', 'PATCH'] as const
}

export function getPatchCustomersCustomerIdBusinessesBusinessIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['businesses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomersCustomerIdBusinessesBusinessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .businesses(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCustomersCustomerIdBusinessesBusinessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['businesses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['businesses']>['patch']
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
    const mutationDefaults = getPatchCustomersCustomerIdBusinessesBusinessIdMutationOptions<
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

export function getCheckoutDomainsQueryKey(
  options?: Parameters<(typeof client)['checkout-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checkout-domains', '/checkout-domains', keyArgs] as const
}

export function getCheckoutDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['checkout-domains']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckoutDomainsQueryKey>
  >({
    queryKey: getCheckoutDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['checkout-domains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCheckoutDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['checkout-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCheckoutDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['checkout-domains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCheckoutDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCheckoutDomainsDomainIdQueryKey(
  params: Parameters<(typeof client)['checkout-domains']>[0],
) {
  return ['checkout-domains', '/checkout-domains/{domain_id}', params] as const
}

export function getCheckoutDomainsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['checkout-domains']>[0],
  options?: Parameters<ReturnType<(typeof client)['checkout-domains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckoutDomainsDomainIdQueryKey>
  >({
    queryKey: getCheckoutDomainsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['checkout-domains'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCheckoutDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['checkout-domains']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCheckoutDomainsDomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['checkout-domains']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCheckoutDomainsDomainIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCheckoutDomainsDomainIdMutationKey() {
  return ['checkout-domains', '/checkout-domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteCheckoutDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['checkout-domains']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['checkout-domains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['checkout-domains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCheckoutDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['checkout-domains'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCheckoutDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['checkout-domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['checkout-domains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['checkout-domains']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['checkout-domains']>['delete']>[1]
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
    const mutationDefaults = getDeleteCheckoutDomainsDomainIdMutationOptions<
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

export function getPostCheckoutDomainsDomainIdVerifyPaymentMethodMutationKey() {
  return [
    'checkout-domains',
    '/checkout-domains/{domain_id}/verify-payment-method',
    'POST',
  ] as const
}

export function getPostCheckoutDomainsDomainIdVerifyPaymentMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['checkout-domains']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckoutDomainsDomainIdVerifyPaymentMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['checkout-domains'](params)[
        'verify-payment-method'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckoutDomainsDomainIdVerifyPaymentMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['checkout-domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['checkout-domains']>['verify-payment-method']['post']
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
    const mutationDefaults = getPostCheckoutDomainsDomainIdVerifyPaymentMethodMutationOptions<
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

export function getSettingsCheckoutFeaturesQueryKey() {
  return ['settings', '/settings/checkout-features'] as const
}

export function getSettingsCheckoutFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['checkout-features']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCheckoutFeaturesQueryKey>
  >({
    queryKey: getSettingsCheckoutFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['checkout-features'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCheckoutFeatures<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCheckoutFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['checkout-features']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsCheckoutFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsCheckoutFeaturesMutationKey() {
  return ['settings', '/settings/checkout-features', 'PATCH'] as const
}

export function getPatchSettingsCheckoutFeaturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-features']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['checkout-features']['patch']>[0]
      options?: Parameters<(typeof client.settings)['checkout-features']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCheckoutFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['checkout-features'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCheckoutFeatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-features']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-features']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['checkout-features']['patch']>[0]
            options?: Parameters<(typeof client.settings)['checkout-features']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCheckoutFeaturesMutationOptions<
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

export function getSettingsCheckoutPaymentMethodsQueryKey() {
  return ['settings', '/settings/checkout-payment-methods'] as const
}

export function getSettingsCheckoutPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['checkout-payment-methods']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCheckoutPaymentMethodsQueryKey>
  >({
    queryKey: getSettingsCheckoutPaymentMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['checkout-payment-methods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCheckoutPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCheckoutPaymentMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['checkout-payment-methods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsCheckoutPaymentMethodsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchSettingsCheckoutPaymentMethodsMutationKey() {
  return ['settings', '/settings/checkout-payment-methods', 'PATCH'] as const
}

export function getPatchSettingsCheckoutPaymentMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['checkout-payment-methods']['patch']>[0]
      options?: Parameters<(typeof client.settings)['checkout-payment-methods']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCheckoutPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['checkout-payment-methods'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCheckoutPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-payment-methods']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['checkout-payment-methods']['patch']>[0]
            options?: Parameters<(typeof client.settings)['checkout-payment-methods']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCheckoutPaymentMethodsMutationOptions<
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

export function getSettingsCheckoutRecoveryQueryKey() {
  return ['settings', '/settings/checkout-recovery'] as const
}

export function getSettingsCheckoutRecoveryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['checkout-recovery']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCheckoutRecoveryQueryKey>
  >({
    queryKey: getSettingsCheckoutRecoveryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['checkout-recovery'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCheckoutRecovery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCheckoutRecoveryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['checkout-recovery']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsCheckoutRecoveryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsCheckoutRecoveryMutationKey() {
  return ['settings', '/settings/checkout-recovery', 'PATCH'] as const
}

export function getPatchSettingsCheckoutRecoveryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['checkout-recovery']['patch']>[0]
      options?: Parameters<(typeof client.settings)['checkout-recovery']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCheckoutRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['checkout-recovery'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCheckoutRecovery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-recovery']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['checkout-recovery']['patch']>[0]
            options?: Parameters<(typeof client.settings)['checkout-recovery']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCheckoutRecoveryMutationOptions<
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

export function getSettingsCheckoutStylesOverlayQueryKey() {
  return ['settings', '/settings/checkout-styles-overlay'] as const
}

export function getSettingsCheckoutStylesOverlayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['checkout-styles-overlay']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCheckoutStylesOverlayQueryKey>
  >({
    queryKey: getSettingsCheckoutStylesOverlayQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['checkout-styles-overlay'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCheckoutStylesOverlay<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCheckoutStylesOverlayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['checkout-styles-overlay']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsCheckoutStylesOverlayQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchSettingsCheckoutStylesOverlayMutationKey() {
  return ['settings', '/settings/checkout-styles-overlay', 'PATCH'] as const
}

export function getPatchSettingsCheckoutStylesOverlayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['checkout-styles-overlay']['patch']>[0]
      options?: Parameters<(typeof client.settings)['checkout-styles-overlay']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCheckoutStylesOverlayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['checkout-styles-overlay'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCheckoutStylesOverlay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-styles-overlay']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['checkout-styles-overlay']['patch']>[0]
            options?: Parameters<(typeof client.settings)['checkout-styles-overlay']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCheckoutStylesOverlayMutationOptions<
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

export function getSettingsCheckoutUrlQueryKey() {
  return ['settings', '/settings/checkout-url'] as const
}

export function getSettingsCheckoutUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['checkout-url']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCheckoutUrlQueryKey>
  >({
    queryKey: getSettingsCheckoutUrlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['checkout-url'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCheckoutUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCheckoutUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['checkout-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsCheckoutUrlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsCheckoutUrlMutationKey() {
  return ['settings', '/settings/checkout-url', 'PATCH'] as const
}

export function getPatchSettingsCheckoutUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['checkout-url']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['checkout-url']['patch']>[0]
      options?: Parameters<(typeof client.settings)['checkout-url']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCheckoutUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['checkout-url'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCheckoutUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['checkout-url']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['checkout-url']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['checkout-url']['patch']>[0]
            options?: Parameters<(typeof client.settings)['checkout-url']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCheckoutUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClientTokensQueryKey(
  options?: Parameters<(typeof client)['client-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['client-tokens', '/client-tokens', keyArgs] as const
}

export function getClientTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['client-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['client-tokens']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['client-tokens']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['client-tokens']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientTokensQueryKey>
  >({
    queryKey: getClientTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['client-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClientTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['client-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['client-tokens']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['client-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['client-tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClientTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostClientTokensMutationKey() {
  return ['client-tokens', '/client-tokens', 'POST'] as const
}

export function getPostClientTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['client-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['client-tokens']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['client-tokens']['post']>[0]
      options?: Parameters<(typeof client)['client-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['client-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClientTokens<
  TError = Exclude<Awaited<ReturnType<(typeof client)['client-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['client-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['client-tokens']['post']>[0]
            options?: Parameters<(typeof client)['client-tokens']['post']>[1]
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
    const mutationDefaults = getPostClientTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClientTokensClientTokenIdQueryKey(
  params: Parameters<(typeof client)['client-tokens']>[0],
) {
  return ['client-tokens', '/client-tokens/{client_token_id}', params] as const
}

export function getClientTokensClientTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['client-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['client-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientTokensClientTokenIdQueryKey>
  >({
    queryKey: getClientTokensClientTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['client-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClientTokensClientTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['client-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientTokensClientTokenIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['client-tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClientTokensClientTokenIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchClientTokensClientTokenIdMutationKey() {
  return ['client-tokens', '/client-tokens/{client_token_id}', 'PATCH'] as const
}

export function getPatchClientTokensClientTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['client-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['client-tokens']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['client-tokens']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClientTokensClientTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['client-tokens'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchClientTokensClientTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['client-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['client-tokens']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['client-tokens']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['client-tokens']>['patch']>[1]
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
    const mutationDefaults = getPatchClientTokensClientTokenIdMutationOptions<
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

export function getCountriesQueryKey() {
  return ['countries', '/countries'] as const
}

export function getCountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountriesQueryKey>
  >({
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCurrenciesQueryKey() {
  return ['currencies', '/currencies'] as const
}

export function getCurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.get>>['error'], null>,
>(options?: Parameters<typeof client.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrenciesQueryKey>
  >({
    queryKey: getCurrenciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCurrenciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCurrenciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsCurrencyConversionsQueryKey() {
  return ['settings', '/settings/currency-conversions'] as const
}

export function getSettingsCurrencyConversionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['currency-conversions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCurrencyConversionsQueryKey>
  >({
    queryKey: getSettingsCurrencyConversionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['currency-conversions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsCurrencyConversions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['currency-conversions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCurrencyConversionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['currency-conversions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsCurrencyConversionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsCurrencyConversionsMutationKey() {
  return ['settings', '/settings/currency-conversions', 'PATCH'] as const
}

export function getPatchSettingsCurrencyConversionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['currency-conversions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['currency-conversions']['patch']>[0]
      options?: Parameters<(typeof client.settings)['currency-conversions']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCurrencyConversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['currency-conversions'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsCurrencyConversions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['currency-conversions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['currency-conversions']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['currency-conversions']['patch']>[0]
            options?: Parameters<(typeof client.settings)['currency-conversions']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsCurrencyConversionsMutationOptions<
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

export function getCustomersQueryKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function getCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersQueryKey>
  >({
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCustomersMutationKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function getPostCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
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
    const mutationDefaults = getPostCustomersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomersCustomerIdQueryKey(params: Parameters<typeof client.customers>[0]) {
  return ['customers', '/customers/{customer_id}', params] as const
}

export function getCustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdQueryKey>
  >({
    queryKey: getCustomersCustomerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchCustomersCustomerIdMutationKey() {
  return ['customers', '/customers/{customer_id}', 'PATCH'] as const
}

export function getPatchCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['patch']>[1]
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
    const mutationDefaults = getPatchCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomersCustomerIdCreditBalancesQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['credit-balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customer_id}/credit-balances', params, keyArgs] as const
}

export function getCustomersCustomerIdCreditBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['credit-balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdCreditBalancesQueryKey>
  >({
    queryKey: getCustomersCustomerIdCreditBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        ['credit-balances'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdCreditBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['credit-balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdCreditBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['credit-balances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdCreditBalancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCustomersCustomerIdAuthTokenMutationKey() {
  return ['customers', '/customers/{customer_id}/auth-token', 'POST'] as const
}

export function getPostCustomersCustomerIdAuthTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['auth-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['auth-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['auth-token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['auth-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersCustomerIdAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params)['auth-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomersCustomerIdAuthToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['auth-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['auth-token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.customers>['auth-token']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['auth-token']['post']>[1]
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
    const mutationDefaults = getPostCustomersCustomerIdAuthTokenMutationOptions<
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

export function getPostCustomersCustomerIdPortalSessionsMutationKey() {
  return ['customers', '/customers/{customer_id}/portal-sessions', 'POST'] as const
}

export function getPostCustomersCustomerIdPortalSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['portal-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['portal-sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['portal-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersCustomerIdPortalSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params)['portal-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomersCustomerIdPortalSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['portal-sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['portal-sessions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['portal-sessions']['post']>[1]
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
    const mutationDefaults = getPostCustomersCustomerIdPortalSessionsMutationOptions<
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

export function getDiscountGroupsQueryKey(
  options?: Parameters<(typeof client)['discount-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discount-groups', '/discount-groups', keyArgs] as const
}

export function getDiscountGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discount-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['discount-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['discount-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discount-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscountGroupsQueryKey>
  >({
    queryKey: getDiscountGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['discount-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDiscountGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discount-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['discount-groups']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['discount-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscountGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['discount-groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscountGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDiscountGroupsMutationKey() {
  return ['discount-groups', '/discount-groups', 'POST'] as const
}

export function getPostDiscountGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['discount-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discount-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['discount-groups']['post']>[0]
      options?: Parameters<(typeof client)['discount-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiscountGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['discount-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDiscountGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['discount-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['discount-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['discount-groups']['post']>[0]
            options?: Parameters<(typeof client)['discount-groups']['post']>[1]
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
    const mutationDefaults = getPostDiscountGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDiscountGroupsDiscountGroupIdQueryKey(
  params: Parameters<(typeof client)['discount-groups']>[0],
) {
  return ['discount-groups', '/discount-groups/{discount_group_id}', params] as const
}

export function getDiscountGroupsDiscountGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['discount-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['discount-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscountGroupsDiscountGroupIdQueryKey>
  >({
    queryKey: getDiscountGroupsDiscountGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['discount-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDiscountGroupsDiscountGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['discount-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscountGroupsDiscountGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['discount-groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscountGroupsDiscountGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchDiscountGroupsDiscountGroupIdMutationKey() {
  return ['discount-groups', '/discount-groups/{discount_group_id}', 'PATCH'] as const
}

export function getPatchDiscountGroupsDiscountGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['discount-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['discount-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['discount-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDiscountGroupsDiscountGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['discount-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDiscountGroupsDiscountGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['discount-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['discount-groups']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['discount-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['discount-groups']>['patch']>[1]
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
    const mutationDefaults = getPatchDiscountGroupsDiscountGroupIdMutationOptions<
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

export function getDiscountsQueryKey(options?: Parameters<typeof client.discounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discounts', '/discounts', keyArgs] as const
}

export function getDiscountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.discounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discounts.get>>['error'], null>,
>(options?: Parameters<typeof client.discounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscountsQueryKey>
  >({
    queryKey: getDiscountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDiscounts<
  TData = Extract<Awaited<ReturnType<typeof client.discounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.discounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDiscountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDiscountsMutationKey() {
  return ['discounts', '/discounts', 'POST'] as const
}

export function getPostDiscountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.discounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.discounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.discounts.post>[0]
      options?: Parameters<typeof client.discounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiscountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.discounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDiscounts<
  TError = Exclude<Awaited<ReturnType<typeof client.discounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.discounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.discounts.post>[0]
            options?: Parameters<typeof client.discounts.post>[1]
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
    const mutationDefaults = getPostDiscountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDiscountsDiscountIdQueryKey(
  params: Parameters<typeof client.discounts>[0],
  options?: Parameters<ReturnType<typeof client.discounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discounts', '/discounts/{discount_id}', params, keyArgs] as const
}

export function getDiscountsDiscountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.discounts>[0],
  options?: Parameters<ReturnType<typeof client.discounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscountsDiscountIdQueryKey>
  >({
    queryKey: getDiscountsDiscountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .discounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDiscountsDiscountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.discounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscountsDiscountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscountsDiscountIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchDiscountsDiscountIdMutationKey() {
  return ['discounts', '/discounts/{discount_id}', 'PATCH'] as const
}

export function getPatchDiscountsDiscountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.discounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.discounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.discounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDiscountsDiscountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.discounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDiscountsDiscountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.discounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.discounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.discounts>['patch']>[1]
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
    const mutationDefaults = getPatchDiscountsDiscountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventTypesQueryKey() {
  return ['event-types', '/event-types'] as const
}

export function getEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['event-types']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['event-types']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventTypesQueryKey>
  >({
    queryKey: getEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['event-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['event-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['event-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpsQueryKey() {
  return ['ips', '/ips'] as const
}

export function getIpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsQueryKey>
  >({
    queryKey: getIpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsExploreEntitiesQueryKey(
  options?: Parameters<typeof client.metrics.explore.entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/explore/entities', keyArgs] as const
}

export function getMetricsExploreEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.explore.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.explore.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.explore.entities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.explore.entities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsExploreEntitiesQueryKey>
  >({
    queryKey: getMetricsExploreEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.explore.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsExploreEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.explore.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.explore.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.explore.entities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsExploreEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.explore.entities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsExploreEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMetricsExploreMutationKey() {
  return ['metrics', '/metrics/explore', 'POST'] as const
}

export function getPostMetricsExploreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.explore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.explore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metrics.explore.post>[0]
      options?: Parameters<typeof client.metrics.explore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsExploreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.explore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetricsExplore<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.explore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.explore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metrics.explore.post>[0]
            options?: Parameters<typeof client.metrics.explore.post>[1]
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
    const mutationDefaults = getPostMetricsExploreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetricsMonthlyRecurringRevenueQueryKey(
  options: Parameters<(typeof client.metrics)['monthly-recurring-revenue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/monthly-recurring-revenue', keyArgs] as const
}

export function getMetricsMonthlyRecurringRevenueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.metrics)['monthly-recurring-revenue']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMonthlyRecurringRevenueQueryKey>
  >({
    queryKey: getMetricsMonthlyRecurringRevenueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['monthly-recurring-revenue'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsMonthlyRecurringRevenue<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsMonthlyRecurringRevenueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.metrics)['monthly-recurring-revenue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMetricsMonthlyRecurringRevenueQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetricsActiveSubscribersQueryKey(
  options: Parameters<(typeof client.metrics)['active-subscribers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/active-subscribers', keyArgs] as const
}

export function getMetricsActiveSubscribersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.metrics)['active-subscribers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsActiveSubscribersQueryKey>
  >({
    queryKey: getMetricsActiveSubscribersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['active-subscribers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsActiveSubscribers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['active-subscribers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsActiveSubscribersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.metrics)['active-subscribers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsActiveSubscribersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsMonthlyRecurringRevenueChangeQueryKey(
  options: Parameters<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/monthly-recurring-revenue-change', keyArgs] as const
}

export function getMetricsMonthlyRecurringRevenueChangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMonthlyRecurringRevenueChangeQueryKey>
  >({
    queryKey: getMetricsMonthlyRecurringRevenueChangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['monthly-recurring-revenue-change'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsMonthlyRecurringRevenueChange<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsMonthlyRecurringRevenueChangeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.metrics)['monthly-recurring-revenue-change']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMetricsMonthlyRecurringRevenueChangeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetricsRevenueQueryKey(
  options: Parameters<typeof client.metrics.revenue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/revenue', keyArgs] as const
}

export function getMetricsRevenueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.revenue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.revenue.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.revenue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.revenue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsRevenueQueryKey>
  >({
    queryKey: getMetricsRevenueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.revenue.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsRevenue<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.revenue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.revenue.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.revenue.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsRevenueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.revenue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsRevenueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsRefundsQueryKey(
  options: Parameters<typeof client.metrics.refunds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/refunds', keyArgs] as const
}

export function getMetricsRefundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.refunds.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.refunds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.refunds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsRefundsQueryKey>
  >({
    queryKey: getMetricsRefundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.refunds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsRefunds<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.refunds.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.refunds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsRefundsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.refunds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsRefundsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsChargebacksQueryKey(
  options: Parameters<typeof client.metrics.chargebacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/chargebacks', keyArgs] as const
}

export function getMetricsChargebacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.chargebacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.chargebacks.get>>['error'], null>,
>(options: Parameters<typeof client.metrics.chargebacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.chargebacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsChargebacksQueryKey>
  >({
    queryKey: getMetricsChargebacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.chargebacks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsChargebacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.chargebacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.chargebacks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.chargebacks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsChargebacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.metrics.chargebacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsChargebacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsCheckoutConversionQueryKey(
  options: Parameters<(typeof client.metrics)['checkout-conversion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/checkout-conversion', keyArgs] as const
}

export function getMetricsCheckoutConversionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.metrics)['checkout-conversion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCheckoutConversionQueryKey>
  >({
    queryKey: getMetricsCheckoutConversionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['checkout-conversion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsCheckoutConversion<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['checkout-conversion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsCheckoutConversionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.metrics)['checkout-conversion']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetricsCheckoutConversionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationSettingsQueryKey(
  options?: Parameters<(typeof client)['notification-settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification-settings', '/notification-settings', keyArgs] as const
}

export function getNotificationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['notification-settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notification-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsQueryKey>
  >({
    queryKey: getNotificationSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notification-settings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notification-settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notification-settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNotificationSettingsMutationKey() {
  return ['notification-settings', '/notification-settings', 'POST'] as const
}

export function getPostNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notification-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['notification-settings']['post']>[0]
      options?: Parameters<(typeof client)['notification-settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notification-settings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notification-settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['notification-settings']['post']>[0]
            options?: Parameters<(typeof client)['notification-settings']['post']>[1]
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
    const mutationDefaults = getPostNotificationSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationSettingsNotificationSettingIdQueryKey(
  params: Parameters<(typeof client)['notification-settings']>[0],
) {
  return [
    'notification-settings',
    '/notification-settings/{notification_setting_id}',
    params,
  ] as const
}

export function getNotificationSettingsNotificationSettingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']>[0],
  options?: Parameters<ReturnType<(typeof client)['notification-settings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsNotificationSettingIdQueryKey>
  >({
    queryKey: getNotificationSettingsNotificationSettingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notification-settings'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationSettingsNotificationSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['notification-settings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsNotificationSettingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['notification-settings']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationSettingsNotificationSettingIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteNotificationSettingsNotificationSettingIdMutationKey() {
  return [
    'notification-settings',
    '/notification-settings/{notification_setting_id}',
    'DELETE',
  ] as const
}

export function getDeleteNotificationSettingsNotificationSettingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['notification-settings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['notification-settings']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['notification-settings']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationSettingsNotificationSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notification-settings'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationSettingsNotificationSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['notification-settings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['notification-settings']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['notification-settings']>['delete']>[1]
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
    const mutationDefaults = getDeleteNotificationSettingsNotificationSettingIdMutationOptions<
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

export function getPatchNotificationSettingsNotificationSettingIdMutationKey() {
  return [
    'notification-settings',
    '/notification-settings/{notification_setting_id}',
    'PATCH',
  ] as const
}

export function getPatchNotificationSettingsNotificationSettingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['notification-settings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['notification-settings']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['notification-settings']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationSettingsNotificationSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notification-settings'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNotificationSettingsNotificationSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['notification-settings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['notification-settings']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['notification-settings']>['patch']>[1]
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
    const mutationDefaults = getPatchNotificationSettingsNotificationSettingIdMutationOptions<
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

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsNotificationIdQueryKey(
  params: Parameters<typeof client.notifications>[0],
) {
  return ['notifications', '/notifications/{notification_id}', params] as const
}

export function getNotificationsNotificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsNotificationIdQueryKey>
  >({
    queryKey: getNotificationsNotificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsNotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsNotificationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsNotificationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNotificationsNotificationIdLogsQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{notification_id}/logs', params, keyArgs] as const
}

export function getNotificationsNotificationIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsNotificationIdLogsQueryKey>
  >({
    queryKey: getNotificationsNotificationIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsNotificationIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsNotificationIdLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsNotificationIdLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNotificationsNotificationIdReplayMutationKey() {
  return ['notifications', '/notifications/{notification_id}/replay', 'POST'] as const
}

export function getPostNotificationsNotificationIdReplayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['replay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['replay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['replay']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['replay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsNotificationIdReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).replay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsNotificationIdReplay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['replay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['replay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications>['replay']['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['replay']['post']>[1]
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
    const mutationDefaults = getPostNotificationsNotificationIdReplayMutationOptions<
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

export function getCustomersCustomerIdPaymentMethodsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{customer_id}/payment-methods', params, keyArgs] as const
}

export function getCustomersCustomerIdPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment-methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdPaymentMethodsQueryKey>
  >({
    queryKey: getCustomersCustomerIdPaymentMethodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        ['payment-methods'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payment-methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdPaymentMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payment-methods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdPaymentMethodsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment-methods']>[0],
) {
  return [
    'customers',
    '/customers/{customer_id}/payment-methods/{payment_method_id}',
    params,
    params2,
  ] as const
}

export function getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment-methods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        ['payment-methods'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['payment-methods']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.customers>['payment-methods']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey() {
  return [
    'customers',
    '/customers/{customer_id}/payment-methods/{payment_method_id}',
    'DELETE',
  ] as const
}

export function getDeleteCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment-methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        ['payment-methods'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.customers>['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['payment-methods']>['delete']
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
    const mutationDefaults =
      getDeleteCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getPricesQueryKey(options?: Parameters<typeof client.prices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prices', '/prices', keyArgs] as const
}

export function getPricesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prices.get>>['error'], null>,
>(options?: Parameters<typeof client.prices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricesQueryKey>
  >({
    queryKey: getPricesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPrices<
  TData = Extract<Awaited<ReturnType<typeof client.prices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.prices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPricesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPricesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPricesMutationKey() {
  return ['prices', '/prices', 'POST'] as const
}

export function getPostPricesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prices.post>[0]
      options?: Parameters<typeof client.prices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPrices<
  TError = Exclude<Awaited<ReturnType<typeof client.prices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.prices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.prices.post>[0]
            options?: Parameters<typeof client.prices.post>[1]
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
    const mutationDefaults = getPostPricesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPricesPriceIdQueryKey(
  params: Parameters<typeof client.prices>[0],
  options?: Parameters<ReturnType<typeof client.prices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prices', '/prices/{price_id}', params, keyArgs] as const
}

export function getPricesPriceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prices>[0],
  options?: Parameters<ReturnType<typeof client.prices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricesPriceIdQueryKey>
  >({
    queryKey: getPricesPriceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .prices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricesPriceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.prices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.prices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricesPriceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPricesPriceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchPricesPriceIdMutationKey() {
  return ['prices', '/prices/{price_id}', 'PATCH'] as const
}

export function getPatchPricesPriceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prices>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.prices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPricesPriceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPricesPriceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prices>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.prices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.prices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.prices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.prices>['patch']>[1]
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
    const mutationDefaults = getPatchPricesPriceIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPricingPreviewMutationKey() {
  return ['pricing-preview', '/pricing-preview', 'POST'] as const
}

export function getPostPricingPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pricing-preview']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['pricing-preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['pricing-preview']['post']>[0]
      options?: Parameters<(typeof client)['pricing-preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pricing-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPricingPreview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pricing-preview']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pricing-preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pricing-preview']['post']>[0]
            options?: Parameters<(typeof client)['pricing-preview']['post']>[1]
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
    const mutationDefaults = getPostPricingPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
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
    queryKey: getProductsQueryKey(options),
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

export function getPostProductsMutationKey() {
  return ['products', '/products', 'POST'] as const
}

export function getPostProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.post>[0]
      options?: Parameters<typeof client.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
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
    const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProductsProductIdQueryKey(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/{product_id}', params, keyArgs] as const
}

export function getProductsProductIdQueryOptions<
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
    ReturnType<typeof getProductsProductIdQueryKey>
  >({
    queryKey: getProductsProductIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsProductId<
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
          ReturnType<typeof getProductsProductIdQueryKey>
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
    return { ...getProductsProductIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchProductsProductIdMutationKey() {
  return ['products', '/products/{product_id}', 'PATCH'] as const
}

export function getPatchProductsProductIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.products>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.products>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchProductsProductId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.products>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.products>['patch']>[1]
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
    const mutationDefaults = getPatchProductsProductIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsQueryKey(options?: Parameters<typeof client.reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports', keyArgs] as const
}

export function getReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsQueryKey>
  >({
    queryKey: getReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostReportsMutationKey() {
  return ['reports', '/reports', 'POST'] as const
}

export function getPostReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.post>[0]
      options?: Parameters<typeof client.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.post>[0]
            options?: Parameters<typeof client.reports.post>[1]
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
    const mutationDefaults = getPostReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsReportIdQueryKey(params: Parameters<typeof client.reports>[0]) {
  return ['reports', '/reports/{report_id}', params] as const
}

export function getReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdQueryKey>
  >({
    queryKey: getReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsReportIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getReportsReportIdDownloadUrlQueryKey(
  params: Parameters<typeof client.reports>[0],
) {
  return ['reports', '/reports/{report_id}/download-url', params] as const
}

export function getReportsReportIdDownloadUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['download-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdDownloadUrlQueryKey>
  >({
    queryKey: getReportsReportIdDownloadUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        ['download-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReportsReportIdDownloadUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['download-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsReportIdDownloadUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['download-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportsReportIdDownloadUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getSettingsStatementDescriptorQueryKey() {
  return ['settings', '/settings/statement-descriptor'] as const
}

export function getSettingsStatementDescriptorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['statement-descriptor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsStatementDescriptorQueryKey>
  >({
    queryKey: getSettingsStatementDescriptorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['statement-descriptor'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsStatementDescriptor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsStatementDescriptorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['statement-descriptor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsStatementDescriptorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsStatementDescriptorMutationKey() {
  return ['settings', '/settings/statement-descriptor', 'PATCH'] as const
}

export function getPatchSettingsStatementDescriptorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['statement-descriptor']['patch']>[0]
      options?: Parameters<(typeof client.settings)['statement-descriptor']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsStatementDescriptorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['statement-descriptor'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsStatementDescriptor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings)['statement-descriptor']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings)['statement-descriptor']['patch']>[0]
            options?: Parameters<(typeof client.settings)['statement-descriptor']['patch']>[1]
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
    const mutationDefaults = getPatchSettingsStatementDescriptorMutationOptions<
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

export function getSimulationTypesQueryKey() {
  return ['simulation-types', '/simulation-types'] as const
}

export function getSimulationTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['simulation-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['simulation-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['simulation-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['simulation-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationTypesQueryKey>
  >({
    queryKey: getSimulationTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['simulation-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['simulation-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['simulation-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['simulation-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['simulation-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimulationTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSimulationsQueryKey(options?: Parameters<typeof client.simulations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['simulations', '/simulations', keyArgs] as const
}

export function getSimulationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.simulations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.get>>['error'], null>,
>(options?: Parameters<typeof client.simulations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.simulations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsQueryKey>
  >({
    queryKey: getSimulationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.simulations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimulations<
  TData = Extract<Awaited<ReturnType<typeof client.simulations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.simulations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.simulations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimulationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSimulationsMutationKey() {
  return ['simulations', '/simulations', 'POST'] as const
}

export function getPostSimulationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.simulations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.post>[0]
      options?: Parameters<typeof client.simulations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimulations<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.simulations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.simulations.post>[0]
            options?: Parameters<typeof client.simulations.post>[1]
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
    const mutationDefaults = getPostSimulationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimulationsSimulationIdQueryKey(
  params: Parameters<typeof client.simulations>[0],
) {
  return ['simulations', '/simulations/{simulation_id}', params] as const
}

export function getSimulationsSimulationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations>[0],
  options?: Parameters<ReturnType<typeof client.simulations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsSimulationIdQueryKey>
  >({
    queryKey: getSimulationsSimulationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .simulations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationsSimulationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.simulations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.simulations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationsSimulationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.simulations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimulationsSimulationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchSimulationsSimulationIdMutationKey() {
  return ['simulations', '/simulations/{simulation_id}', 'PATCH'] as const
}

export function getPatchSimulationsSimulationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.simulations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.simulations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSimulationsSimulationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSimulationsSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.simulations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.simulations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.simulations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.simulations>['patch']>[1]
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
    const mutationDefaults = getPatchSimulationsSimulationIdMutationOptions<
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

export function getSimulationsSimulationIdRunsQueryKey(
  params: Parameters<typeof client.simulations>[0],
  options?: Parameters<ReturnType<typeof client.simulations>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['simulations', '/simulations/{simulation_id}/runs', params, keyArgs] as const
}

export function getSimulationsSimulationIdRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations>[0],
  options?: Parameters<ReturnType<typeof client.simulations>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsSimulationIdRunsQueryKey>
  >({
    queryKey: getSimulationsSimulationIdRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .simulations(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationsSimulationIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.simulations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationsSimulationIdRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.simulations>['runs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimulationsSimulationIdRunsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSimulationsSimulationIdRunsMutationKey() {
  return ['simulations', '/simulations/{simulation_id}/runs', 'POST'] as const
}

export function getPostSimulationsSimulationIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations>['runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.simulations>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsSimulationIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations(params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimulationsSimulationIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.simulations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.simulations>['runs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.simulations>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.simulations>['runs']['post']>[1]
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
    const mutationDefaults = getPostSimulationsSimulationIdRunsMutationOptions<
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

export function getSimulationsSimulationIdRunsSimulationRunIdQueryKey(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'simulations',
    '/simulations/{simulation_id}/runs/{simulation_run_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSimulationsSimulationIdRunsSimulationRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsSimulationIdRunsSimulationRunIdQueryKey>
  >({
    queryKey: getSimulationsSimulationIdRunsSimulationRunIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .simulations(params)
        .runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationsSimulationIdRunsSimulationRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.simulations>[0],
  params2: () => Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationsSimulationIdRunsSimulationRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimulationsSimulationIdRunsSimulationRunIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSimulationsSimulationIdRunsSimulationRunIdEventsQueryKey(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'simulations',
    '/simulations/{simulation_id}/runs/{simulation_run_id}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSimulationsSimulationIdRunsSimulationRunIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsSimulationIdRunsSimulationRunIdEventsQueryKey>
  >({
    queryKey: getSimulationsSimulationIdRunsSimulationRunIdEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .simulations(params)
        .runs(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationsSimulationIdRunsSimulationRunIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.simulations>[0],
  params2: () => Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimulationsSimulationIdRunsSimulationRunIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.simulations>['runs']>['events']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimulationsSimulationIdRunsSimulationRunIdEventsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryKey(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>[0],
) {
  return [
    'simulations',
    '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryKey>
  >({
    queryKey: getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .simulations(params)
        .runs(params2)
        .events(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.simulations>[0],
  params2: () => Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayMutationKey() {
  return [
    'simulations',
    '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}/replay',
    'POST',
  ] as const
}

export function getPostSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
        >['replay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations>[0],
  params2: Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
          >['replay']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
        >['replay']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
        >['replay']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .simulations(params)
        .runs(params2)
        .events(params3)
        .replay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
        >['replay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.simulations>[0],
  params2: () => Parameters<ReturnType<typeof client.simulations>['runs']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.simulations>['runs']>['events']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
                >['replay']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
              >['replay']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.simulations>['runs']>['events']
              >['replay']['post']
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
    const mutationDefaults =
      getPostSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSubscriptionsSubscriptionIdHistoryQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{subscription_id}/history', params, keyArgs] as const
}

export function getSubscriptionsSubscriptionIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdHistoryQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptionsSubscriptionIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsSubscriptionIdHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{subscription_id}', params, keyArgs] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}', 'PATCH'] as const
}

export function getPatchSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['patch']>[1]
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
    const mutationDefaults = getPatchSubscriptionsSubscriptionIdMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdCancelMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/cancel', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['cancel']['post']>[1]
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdCancelMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdPauseMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/pause', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['pause']['post']>[1]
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdPauseMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdResumeMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/resume', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['resume']['post']>[1]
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdResumeMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdActivateMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/activate', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subscriptions>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['activate']['post']>[1]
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdActivateMutationOptions<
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

export function getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return [
    'subscriptions',
    '/subscriptions/{subscription_id}/update-payment-method-transaction',
    params,
  ] as const
}

export function getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        ['update-payment-method-transaction'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.subscriptions>['update-payment-method-transaction']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchSubscriptionsSubscriptionIdPreviewMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/preview', 'PATCH'] as const
}

export function getPatchSubscriptionsSubscriptionIdPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['preview']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['preview']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['preview']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['preview']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsSubscriptionIdPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).preview.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSubscriptionsSubscriptionIdPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['preview']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['preview']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['preview']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['preview']['patch']>[1]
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
    const mutationDefaults = getPatchSubscriptionsSubscriptionIdPreviewMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdChargeMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/charge', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdChargeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['charge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['charge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdChargeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).charge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['charge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['charge']['post']>[1]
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdChargeMutationOptions<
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

export function getPostSubscriptionsSubscriptionIdChargePreviewMutationKey() {
  return ['subscriptions', '/subscriptions/{subscription_id}/charge/preview', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdChargePreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdChargePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).charge.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsSubscriptionIdChargePreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['charge']['preview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.subscriptions>['charge']['preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['charge']['preview']['post']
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
    const mutationDefaults = getPostSubscriptionsSubscriptionIdChargePreviewMutationOptions<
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

export function getSettingsTaxQueryKey() {
  return ['settings', '/settings/tax'] as const
}

export function getSettingsTaxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tax.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.tax.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.tax.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTaxQueryKey>
  >({
    queryKey: getSettingsTaxQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.tax.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsTax<
  TData = Extract<Awaited<ReturnType<typeof client.settings.tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tax.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.tax.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsTaxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.tax.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsTaxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSettingsTaxMutationKey() {
  return ['settings', '/settings/tax', 'PATCH'] as const
}

export function getPatchSettingsTaxMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tax.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.tax.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.tax.patch>[0]
      options?: Parameters<typeof client.settings.tax.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsTaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.tax.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSettingsTax<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tax.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.tax.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.tax.patch>[0]
            options?: Parameters<typeof client.settings.tax.patch>[1]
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
    const mutationDefaults = getPatchSettingsTaxMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTransactionsMutationKey() {
  return ['transactions', '/transactions', 'POST'] as const
}

export function getPostTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.post>[0]
      options?: Parameters<typeof client.transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.post>[0]
            options?: Parameters<typeof client.transactions.post>[1]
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
    const mutationDefaults = getPostTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/{transaction_id}', params, keyArgs] as const
}

export function getTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsTransactionIdQueryKey>
  >({
    queryKey: getTransactionsTransactionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsTransactionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionsTransactionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchTransactionsTransactionIdMutationKey() {
  return ['transactions', '/transactions/{transaction_id}', 'PATCH'] as const
}

export function getPatchTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['patch']>[1]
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
    const mutationDefaults = getPatchTransactionsTransactionIdMutationOptions<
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

export function getPostTransactionsPreviewMutationKey() {
  return ['transactions', '/transactions/preview', 'POST'] as const
}

export function getPostTransactionsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.preview.post>[0]
      options?: Parameters<typeof client.transactions.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.preview.post>[0]
            options?: Parameters<typeof client.transactions.preview.post>[1]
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
    const mutationDefaults = getPostTransactionsPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsTransactionIdReviseMutationKey() {
  return ['transactions', '/transactions/{transaction_id}/revise', 'POST'] as const
}

export function getPostTransactionsTransactionIdReviseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['revise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['revise']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['revise']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['revise']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsTransactionIdReviseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).revise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsTransactionIdRevise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['revise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['revise']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['revise']['post']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['revise']['post']>[1]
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
    const mutationDefaults = getPostTransactionsTransactionIdReviseMutationOptions<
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

export function getTransactionsTransactionIdInvoiceQueryKey(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['invoice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/{transaction_id}/invoice', params, keyArgs] as const
}

export function getTransactionsTransactionIdInvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['invoice']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsTransactionIdInvoiceQueryKey>
  >({
    queryKey: getTransactionsTransactionIdInvoiceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactions(params)
        .invoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsTransactionIdInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['invoice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsTransactionIdInvoiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['invoice']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionsTransactionIdInvoiceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVerificationsQueryKey(options?: Parameters<typeof client.verifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verifications', '/verifications', keyArgs] as const
}

export function getVerificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.get>>['error'], null>,
>(options?: Parameters<typeof client.verifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationsQueryKey>
  >({
    queryKey: getVerificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVerifications<
  TData = Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVerificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVerificationsVerificationIdQueryKey(
  params: Parameters<typeof client.verifications>[0],
) {
  return ['verifications', '/verifications/{verification_id}', params] as const
}

export function getVerificationsVerificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications>[0],
  options?: Parameters<ReturnType<typeof client.verifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationsVerificationIdQueryKey>
  >({
    queryKey: getVerificationsVerificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .verifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVerificationsVerificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.verifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationsVerificationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVerificationsVerificationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
