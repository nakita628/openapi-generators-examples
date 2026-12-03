import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAcceptanceRequestedKey() {
  return ['acceptance-requested'] as const
}

export function getAttemptedDeliveryQueryResolvedKey() {
  return ['attempted-delivery-query-resolved'] as const
}

export function getCheckoutKey() {
  return ['checkout'] as const
}

export function getConsumersKey() {
  return ['consumers'] as const
}

export function getDeliveryKey() {
  return ['delivery'] as const
}

export function getDeliveryFailedKey() {
  return ['delivery-failed'] as const
}

export function getDeliveryFeesKey() {
  return ['delivery-fees'] as const
}

export function getDriverAssignedToDeliveryKey() {
  return ['driver-assigned-to-delivery'] as const
}

export function getDriverAtDeliveryAddressKey() {
  return ['driver-at-delivery-address'] as const
}

export function getDriverAtRestaurantKey() {
  return ['driver-at-restaurant'] as const
}

export function getDriverHasDeliveredOrderKey() {
  return ['driver-has-delivered-order'] as const
}

export function getDriverLocationKey() {
  return ['driver-location'] as const
}

export function getDriverOnTheirWayToDeliveryAddressKey() {
  return ['driver-on-their-way-to-delivery-address'] as const
}

export function getLateOrderCompensationQueryKey() {
  return ['late-order-compensation-query'] as const
}

export function getLateOrderQueryKey() {
  return ['late-order-query'] as const
}

export function getMenuIngestionCompleteKey() {
  return ['menu-ingestion-complete'] as const
}

export function getOrderAcceptedKey() {
  return ['order-accepted'] as const
}

export function getOrderCancelledKey() {
  return ['order-cancelled'] as const
}

export function getOrderEligibleForRestaurantCompensationKey() {
  return ['order-eligible-for-restaurant-compensation'] as const
}

export function getOrderIsReadyForPickupKey() {
  return ['order-is-ready-for-pickup'] as const
}

export function getOrderReadyForPreparationAsyncKey() {
  return ['order-ready-for-preparation-async'] as const
}

export function getOrderReadyForPreparationSyncKey() {
  return ['order-ready-for-preparation-sync'] as const
}

export function getOrderRejectedKey() {
  return ['order-rejected'] as const
}

export function getOrderRequiresDeliveryAcceptanceKey() {
  return ['order-requires-delivery-acceptance'] as const
}

export function getOrderTimeUpdatedKey() {
  return ['order-time-updated'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getRedeliveryRequestedKey() {
  return ['redelivery-requested'] as const
}

export function getRestaurantOfflineStatusKey() {
  return ['restaurant-offline-status'] as const
}

export function getRestaurantOnlineStatusKey() {
  return ['restaurant-online-status'] as const
}

export function getRestaurantsKey() {
  return ['restaurants'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSendToPosFailedKey() {
  return ['send-to-pos-failed'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getTenantKey() {
  return ['{tenant}'] as const
}

export function getPostAcceptanceRequestedMutationKey() {
  return ['acceptance-requested', '/acceptance-requested', 'POST'] as const
}

export function getPostAcceptanceRequestedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['acceptance-requested']['post']>[0]
      options?: Parameters<(typeof client)['acceptance-requested']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAcceptanceRequestedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['acceptance-requested'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAcceptanceRequested<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['acceptance-requested']['post']>[0]
            options?: Parameters<(typeof client)['acceptance-requested']['post']>[1]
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
    const mutationDefaults = getPostAcceptanceRequestedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAttemptedDeliveryQueryResolvedMutationKey() {
  return ['attempted-delivery-query-resolved', '/attempted-delivery-query-resolved', 'PUT'] as const
}

export function getPutAttemptedDeliveryQueryResolvedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[0]
      options?: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAttemptedDeliveryQueryResolvedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attempted-delivery-query-resolved'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAttemptedDeliveryQueryResolved<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[0]
            options?: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[1]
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
    const mutationDefaults = getPutAttemptedDeliveryQueryResolvedMutationOptions<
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

export function getCheckoutTenantCheckoutIdQueryKey(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
) {
  return ['checkout', '/checkout/{tenant}/{checkoutId}', params, params2] as const
}

export function getCheckoutTenantCheckoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckoutTenantCheckoutIdQueryKey>
  >({
    queryKey: getCheckoutTenantCheckoutIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checkout(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCheckoutTenantCheckoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checkout>[0],
  params2: () => Parameters<ReturnType<typeof client.checkout>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCheckoutTenantCheckoutIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCheckoutTenantCheckoutIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchCheckoutTenantCheckoutIdMutationKey() {
  return ['checkout', '/checkout/{tenant}/{checkoutId}', 'PATCH'] as const
}

export function getPatchCheckoutTenantCheckoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCheckoutTenantCheckoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkout(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCheckoutTenantCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checkout>[0],
  params2: () => Parameters<ReturnType<typeof client.checkout>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[1]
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
    const mutationDefaults = getPatchCheckoutTenantCheckoutIdMutationOptions<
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

export function getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryKey(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
) {
  return [
    'checkout',
    '/checkout/{tenant}/{checkoutId}/fulfilment/availabletimes',
    params,
    params2,
  ] as const
}

export function getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryKey>
  >({
    queryKey: getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checkout(params)(params2)
        .fulfilment.availabletimes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCheckoutTenantCheckoutIdFulfilmentAvailabletimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checkout>[0],
  params2: () => Parameters<ReturnType<typeof client.checkout>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.checkout>
                >['fulfilment']['availabletimes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCheckoutTenantCheckoutIdFulfilmentAvailabletimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getConsumersTenantQueryKey(
  params: Parameters<typeof client.consumers>[0],
  options: Parameters<ReturnType<typeof client.consumers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumers', '/consumers/{tenant}', params, keyArgs] as const
}

export function getConsumersTenantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.consumers>[0],
  options: Parameters<ReturnType<typeof client.consumers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumersTenantQueryKey>
  >({
    queryKey: getConsumersTenantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .consumers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsumersTenant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.consumers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsumersTenantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.consumers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConsumersTenantQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostConsumersTenantMutationKey() {
  return ['consumers', '/consumers/{tenant}', 'POST'] as const
}

export function getPostConsumersTenantMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersTenant<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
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
    const mutationDefaults = getPostConsumersTenantMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConsumersTenantMeCommunicationPreferencesQueryKey(
  params: Parameters<typeof client.consumers>[0],
) {
  return ['consumers', '/consumers/{tenant}/me/communication-preferences', params] as const
}

export function getConsumersTenantMeCommunicationPreferencesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: Parameters<
    ReturnType<typeof client.consumers>['me']['communication-preferences']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumersTenantMeCommunicationPreferencesQueryKey>
  >({
    queryKey: getConsumersTenantMeCommunicationPreferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .consumers(params)
        .me['communication-preferences'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsumersTenantMeCommunicationPreferences<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.consumers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.consumers>['me']['communication-preferences']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsumersTenantMeCommunicationPreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.consumers>['me']['communication-preferences']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConsumersTenantMeCommunicationPreferencesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getConsumersTenantMeCommunicationPreferencesTypeQueryKey(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
) {
  return [
    'consumers',
    '/consumers/{tenant}/me/communication-preferences/{type}',
    params,
    params2,
  ] as const
}

export function getConsumersTenantMeCommunicationPreferencesTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumersTenantMeCommunicationPreferencesTypeQueryKey>
  >({
    queryKey: getConsumersTenantMeCommunicationPreferencesTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .consumers(params)
        .me['communication-preferences'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsumersTenantMeCommunicationPreferencesType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<
    ReturnType<typeof client.consumers>['me']['communication-preferences']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsumersTenantMeCommunicationPreferencesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConsumersTenantMeCommunicationPreferencesTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutConsumersTenantMeCommunicationPreferencesTypeMutationKey() {
  return ['consumers', '/consumers/{tenant}/me/communication-preferences/{type}', 'PUT'] as const
}

export function getPutConsumersTenantMeCommunicationPreferencesTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumersTenantMeCommunicationPreferencesTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .me['communication-preferences'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConsumersTenantMeCommunicationPreferencesType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<
    ReturnType<typeof client.consumers>['me']['communication-preferences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['me']['communication-preferences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['me']['communication-preferences']
              >['put']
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
    const mutationDefaults = getPutConsumersTenantMeCommunicationPreferencesTypeMutationOptions<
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

export function getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationKey() {
  return [
    'consumers',
    '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    'POST',
  ] as const
}

export function getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.consumers>['me']['communication-preferences']
            >['subscribedChannels']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .me['communication-preferences'](params2)
        .subscribedChannels(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<
    ReturnType<typeof client.consumers>['me']['communication-preferences']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.consumers>['me']['communication-preferences']
                  >['subscribedChannels']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['subscribedChannels']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['subscribedChannels']
              >['post']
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
      getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationOptions<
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

export function getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationKey() {
  return [
    'consumers',
    '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    'DELETE',
  ] as const
}

export function getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.consumers>['me']['communication-preferences']
            >['subscribedChannels']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .me['communication-preferences'](params2)
        .subscribedChannels(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['me']['communication-preferences']
          >['subscribedChannels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<
    ReturnType<typeof client.consumers>['me']['communication-preferences']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.consumers>['me']['communication-preferences']
                  >['subscribedChannels']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['subscribedChannels']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['me']['communication-preferences']
                >['subscribedChannels']
              >['delete']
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
      getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelMutationOptions<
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

export function getPutDeliveryFailedMutationKey() {
  return ['delivery-failed', '/delivery-failed', 'PUT'] as const
}

export function getPutDeliveryFailedMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['delivery-failed']['put']>[0]
      options?: Parameters<(typeof client)['delivery-failed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveryFailedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delivery-failed'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveryFailed<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['delivery-failed']['put']>[0]
            options?: Parameters<(typeof client)['delivery-failed']['put']>[1]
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
    const mutationDefaults = getPutDeliveryFailedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeliveryFeesTenantQueryKey(
  params: Parameters<(typeof client)['delivery-fees']>[0],
  options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery-fees', '/delivery-fees/{tenant}', params, keyArgs] as const
}

export function getDeliveryFeesTenantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['delivery-fees']>[0],
  options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveryFeesTenantQueryKey>
  >({
    queryKey: getDeliveryFeesTenantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['delivery-fees'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveryFeesTenant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['delivery-fees']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveryFeesTenantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDeliveryFeesTenantQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeliveryEstimateQueryKey(
  options: Parameters<typeof client.delivery.estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery', '/delivery/estimate', keyArgs] as const
}

export function getDeliveryEstimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.delivery.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.estimate.get>>['error'], null>,
>(options: Parameters<typeof client.delivery.estimate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.delivery.estimate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveryEstimateQueryKey>
  >({
    queryKey: getDeliveryEstimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery.estimate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveryEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.delivery.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.estimate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.delivery.estimate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveryEstimateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.delivery.estimate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliveryEstimateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeliveryPoolsQueryKey() {
  return ['delivery', '/delivery/pools'] as const
}

export function getDeliveryPoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.get>>['error'], null>,
>(options?: Parameters<typeof client.delivery.pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveryPoolsQueryKey>
  >({
    queryKey: getDeliveryPoolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveryPools<
  TData = Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveryPoolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.delivery.pools.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeliveryPoolsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeliveryPoolsMutationKey() {
  return ['delivery', '/delivery/pools', 'POST'] as const
}

export function getPostDeliveryPoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delivery.pools.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delivery.pools.post>[0]
      options?: Parameters<typeof client.delivery.pools.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeliveryPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeliveryPools<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.delivery.pools.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.delivery.pools.post>[0]
            options?: Parameters<typeof client.delivery.pools.post>[1]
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
    const mutationDefaults = getPostDeliveryPoolsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeliveryPoolsDeliveryPoolIdQueryKey(
  params: Parameters<typeof client.delivery.pools>[0],
) {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', params] as const
}

export function getDeliveryPoolsDeliveryPoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: Parameters<ReturnType<typeof client.delivery.pools>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveryPoolsDeliveryPoolIdQueryKey>
  >({
    queryKey: getDeliveryPoolsDeliveryPoolIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery
        .pools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveryPoolsDeliveryPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveryPoolsDeliveryPoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.delivery.pools>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDeliveryPoolsDeliveryPoolIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDeliveryPoolsDeliveryPoolIdMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'PUT'] as const
}

export function getPutDeliveryPoolsDeliveryPoolIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery.pools>['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveryPoolsDeliveryPoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery.pools>['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['put']>[1]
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
    const mutationDefaults = getPutDeliveryPoolsDeliveryPoolIdMutationOptions<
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

export function getDeleteDeliveryPoolsDeliveryPoolIdMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'DELETE'] as const
}

export function getDeleteDeliveryPoolsDeliveryPoolIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeliveryPoolsDeliveryPoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[1]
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
    const mutationDefaults = getDeleteDeliveryPoolsDeliveryPoolIdMutationOptions<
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

export function getPatchDeliveryPoolsDeliveryPoolIdMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'PATCH'] as const
}

export function getPatchDeliveryPoolsDeliveryPoolIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDeliveryPoolsDeliveryPoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[1]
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
    const mutationDefaults = getPatchDeliveryPoolsDeliveryPoolIdMutationOptions<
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

export function getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryKey(
  params: Parameters<typeof client.delivery.pools>[0],
) {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/availability/relative', params] as const
}

export function getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: Parameters<
    ReturnType<typeof client.delivery.pools>['availability']['relative']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryKey>
  >({
    queryKey: getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery
        .pools(params)
        .availability.relative.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveryPoolsDeliveryPoolIdAvailabilityRelative<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.delivery.pools>['availability']['relative']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.delivery.pools>['availability']['relative']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/availability/relative', 'PUT'] as const
}

export function getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery
        .pools(params)
        .availability.relative.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveryPoolsDeliveryPoolIdAvailabilityRelative<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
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
    const mutationDefaults = getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeMutationOptions<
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

export function getPutDeliveryPoolsDeliveryPoolIdHoursMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/hours', 'PUT'] as const
}

export function getPutDeliveryPoolsDeliveryPoolIdHoursMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveryPoolsDeliveryPoolIdHoursMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).hours.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveryPoolsDeliveryPoolIdHours<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[1]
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
    const mutationDefaults = getPutDeliveryPoolsDeliveryPoolIdHoursMutationOptions<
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

export function getPutDeliveryPoolsDeliveryPoolIdRestaurantsMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/restaurants', 'PUT'] as const
}

export function getPutDeliveryPoolsDeliveryPoolIdRestaurantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveryPoolsDeliveryPoolIdRestaurantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).restaurants.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveryPoolsDeliveryPoolIdRestaurants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[1]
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
    const mutationDefaults = getPutDeliveryPoolsDeliveryPoolIdRestaurantsMutationOptions<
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

export function getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsMutationKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/restaurants', 'DELETE'] as const
}

export function getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery.pools(params).restaurants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeliveryPoolsDeliveryPoolIdRestaurants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery.pools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.delivery.pools>['restaurants']['delete']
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
    const mutationDefaults = getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsMutationOptions<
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

export function getPutDriverAssignedToDeliveryMutationKey() {
  return ['driver-assigned-to-delivery', '/driver-assigned-to-delivery', 'PUT'] as const
}

export function getPutDriverAssignedToDeliveryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[0]
      options?: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverAssignedToDeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-assigned-to-delivery'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverAssignedToDelivery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[0]
            options?: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[1]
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
    const mutationDefaults = getPutDriverAssignedToDeliveryMutationOptions<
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

export function getPutDriverAtDeliveryAddressMutationKey() {
  return ['driver-at-delivery-address', '/driver-at-delivery-address', 'PUT'] as const
}

export function getPutDriverAtDeliveryAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-at-delivery-address']['put']>[0]
      options?: Parameters<(typeof client)['driver-at-delivery-address']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverAtDeliveryAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-at-delivery-address'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverAtDeliveryAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-at-delivery-address']['put']>[0]
            options?: Parameters<(typeof client)['driver-at-delivery-address']['put']>[1]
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
    const mutationDefaults = getPutDriverAtDeliveryAddressMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDriverAtRestaurantMutationKey() {
  return ['driver-at-restaurant', '/driver-at-restaurant', 'PUT'] as const
}

export function getPutDriverAtRestaurantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-at-restaurant']['put']>[0]
      options?: Parameters<(typeof client)['driver-at-restaurant']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverAtRestaurantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-at-restaurant'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverAtRestaurant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-at-restaurant']['put']>[0]
            options?: Parameters<(typeof client)['driver-at-restaurant']['put']>[1]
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
    const mutationDefaults = getPutDriverAtRestaurantMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDriverHasDeliveredOrderMutationKey() {
  return ['driver-has-delivered-order', '/driver-has-delivered-order', 'PUT'] as const
}

export function getPutDriverHasDeliveredOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-has-delivered-order']['put']>[0]
      options?: Parameters<(typeof client)['driver-has-delivered-order']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverHasDeliveredOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-has-delivered-order'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverHasDeliveredOrder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-has-delivered-order']['put']>[0]
            options?: Parameters<(typeof client)['driver-has-delivered-order']['put']>[1]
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
    const mutationDefaults = getPutDriverHasDeliveredOrderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDriverLocationMutationKey() {
  return ['driver-location', '/driver-location', 'PUT'] as const
}

export function getPutDriverLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['driver-location']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-location']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-location']['put']>[0]
      options?: Parameters<(typeof client)['driver-location']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-location'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverLocation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['driver-location']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-location']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-location']['put']>[0]
            options?: Parameters<(typeof client)['driver-location']['put']>[1]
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
    const mutationDefaults = getPutDriverLocationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDriverOnTheirWayToDeliveryAddressMutationKey() {
  return [
    'driver-on-their-way-to-delivery-address',
    '/driver-on-their-way-to-delivery-address',
    'PUT',
  ] as const
}

export function getPutDriverOnTheirWayToDeliveryAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[0]
      options?: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDriverOnTheirWayToDeliveryAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['driver-on-their-way-to-delivery-address'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutDriverOnTheirWayToDeliveryAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[0]
            options?: Parameters<
              (typeof client)['driver-on-their-way-to-delivery-address']['put']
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
    const mutationDefaults = getPutDriverOnTheirWayToDeliveryAddressMutationOptions<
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

export function getPostLateOrderCompensationQueryMutationKey() {
  return ['late-order-compensation-query', '/late-order-compensation-query', 'POST'] as const
}

export function getPostLateOrderCompensationQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['late-order-compensation-query']['post']>[0]
      options?: Parameters<(typeof client)['late-order-compensation-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLateOrderCompensationQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['late-order-compensation-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLateOrderCompensationQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['late-order-compensation-query']['post']>[0]
            options?: Parameters<(typeof client)['late-order-compensation-query']['post']>[1]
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
    const mutationDefaults = getPostLateOrderCompensationQueryMutationOptions<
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

export function getPostLateOrderQueryMutationKey() {
  return ['late-order-query', '/late-order-query', 'POST'] as const
}

export function getPostLateOrderQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['late-order-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['late-order-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['late-order-query']['post']>[0]
      options?: Parameters<(typeof client)['late-order-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLateOrderQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['late-order-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLateOrderQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client)['late-order-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['late-order-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['late-order-query']['post']>[0]
            options?: Parameters<(typeof client)['late-order-query']['post']>[1]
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
    const mutationDefaults = getPostLateOrderQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMenuIngestionCompleteMutationKey() {
  return ['menu-ingestion-complete', '/menu-ingestion-complete', 'POST'] as const
}

export function getPostMenuIngestionCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['menu-ingestion-complete']['post']>[0]
      options?: Parameters<(typeof client)['menu-ingestion-complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMenuIngestionCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['menu-ingestion-complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMenuIngestionComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['menu-ingestion-complete']['post']>[0]
            options?: Parameters<(typeof client)['menu-ingestion-complete']['post']>[1]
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
    const mutationDefaults = getPostMenuIngestionCompleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrderAcceptedMutationKey() {
  return ['order-accepted', '/order-accepted', 'POST'] as const
}

export function getPostOrderAcceptedMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-accepted']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-accepted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-accepted']['post']>[0]
      options?: Parameters<(typeof client)['order-accepted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderAcceptedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-accepted'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderAccepted<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-accepted']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-accepted']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-accepted']['post']>[0]
            options?: Parameters<(typeof client)['order-accepted']['post']>[1]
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
    const mutationDefaults = getPostOrderAcceptedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrderCancelledMutationKey() {
  return ['order-cancelled', '/order-cancelled', 'POST'] as const
}

export function getPostOrderCancelledMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-cancelled']['post']>[0]
      options?: Parameters<(typeof client)['order-cancelled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderCancelledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-cancelled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderCancelled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-cancelled']['post']>[0]
            options?: Parameters<(typeof client)['order-cancelled']['post']>[1]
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
    const mutationDefaults = getPostOrderCancelledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrderEligibleForRestaurantCompensationMutationKey() {
  return [
    'order-eligible-for-restaurant-compensation',
    '/order-eligible-for-restaurant-compensation',
    'POST',
  ] as const
}

export function getPostOrderEligibleForRestaurantCompensationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-eligible-for-restaurant-compensation']['post']>[0]
      options?: Parameters<(typeof client)['order-eligible-for-restaurant-compensation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderEligibleForRestaurantCompensationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-eligible-for-restaurant-compensation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderEligibleForRestaurantCompensation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['order-eligible-for-restaurant-compensation']['post']
            >[0]
            options?: Parameters<
              (typeof client)['order-eligible-for-restaurant-compensation']['post']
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
    const mutationDefaults = getPostOrderEligibleForRestaurantCompensationMutationOptions<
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

export function getPutOrderIsReadyForPickupMutationKey() {
  return ['order-is-ready-for-pickup', '/order-is-ready-for-pickup', 'PUT'] as const
}

export function getPutOrderIsReadyForPickupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[0]
      options?: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrderIsReadyForPickupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-is-ready-for-pickup'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrderIsReadyForPickup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[0]
            options?: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[1]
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
    const mutationDefaults = getPutOrderIsReadyForPickupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrderReadyForPreparationAsyncMutationKey() {
  return [
    'order-ready-for-preparation-async',
    '/order-ready-for-preparation-async',
    'POST',
  ] as const
}

export function getPostOrderReadyForPreparationAsyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[0]
      options?: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderReadyForPreparationAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-ready-for-preparation-async'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderReadyForPreparationAsync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[0]
            options?: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[1]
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
    const mutationDefaults = getPostOrderReadyForPreparationAsyncMutationOptions<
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

export function getPostOrderReadyForPreparationSyncMutationKey() {
  return ['order-ready-for-preparation-sync', '/order-ready-for-preparation-sync', 'POST'] as const
}

export function getPostOrderReadyForPreparationSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[0]
      options?: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderReadyForPreparationSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-ready-for-preparation-sync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderReadyForPreparationSync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[0]
            options?: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[1]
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
    const mutationDefaults = getPostOrderReadyForPreparationSyncMutationOptions<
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

export function getPostOrderRejectedMutationKey() {
  return ['order-rejected', '/order-rejected', 'POST'] as const
}

export function getPostOrderRejectedMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-rejected']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-rejected']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-rejected']['post']>[0]
      options?: Parameters<(typeof client)['order-rejected']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderRejectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-rejected'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderRejected<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-rejected']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-rejected']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-rejected']['post']>[0]
            options?: Parameters<(typeof client)['order-rejected']['post']>[1]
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
    const mutationDefaults = getPostOrderRejectedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrderRequiresDeliveryAcceptanceMutationKey() {
  return [
    'order-requires-delivery-acceptance',
    '/order-requires-delivery-acceptance',
    'PUT',
  ] as const
}

export function getPutOrderRequiresDeliveryAcceptanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[0]
      options?: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrderRequiresDeliveryAcceptanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-requires-delivery-acceptance'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrderRequiresDeliveryAcceptance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[0]
            options?: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[1]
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
    const mutationDefaults = getPutOrderRequiresDeliveryAcceptanceMutationOptions<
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

export function getPostOrderTimeUpdatedMutationKey() {
  return ['order-time-updated', '/order-time-updated', 'POST'] as const
}

export function getPostOrderTimeUpdatedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order-time-updated']['post']>[0]
      options?: Parameters<(typeof client)['order-time-updated']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderTimeUpdatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order-time-updated'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrderTimeUpdated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['order-time-updated']['post']>[0]
            options?: Parameters<(typeof client)['order-time-updated']['post']>[1]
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
    const mutationDefaults = getPostOrderTimeUpdatedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrdersMutationKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function getPostOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orders.post>[0]
            options?: Parameters<typeof client.orders.post>[1]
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
    const mutationDefaults = getPostOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersDeliverystateDriverlocationMutationKey() {
  return ['orders', '/orders/deliverystate/driverlocation', 'PUT'] as const
}

export function getPutOrdersDeliverystateDriverlocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orders.deliverystate.driverlocation.put>[0]
      options?: Parameters<typeof client.orders.deliverystate.driverlocation.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersDeliverystateDriverlocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.deliverystate.driverlocation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersDeliverystateDriverlocation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orders.deliverystate.driverlocation.put>[0]
            options?: Parameters<typeof client.orders.deliverystate.driverlocation.put>[1]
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
    const mutationDefaults = getPutOrdersDeliverystateDriverlocationMutationOptions<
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

export function getPutOrdersOrderIdAcceptMutationKey() {
  return ['orders', '/orders/{orderId}/accept', 'PUT'] as const
}

export function getPutOrdersOrderIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['accept']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['accept']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['accept']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['accept']['put']>[1]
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
    const mutationDefaults = getPutOrdersOrderIdAcceptMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersOrderIdCancelMutationKey() {
  return ['orders', '/orders/{orderId}/cancel', 'PUT'] as const
}

export function getPutOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[1]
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
    const mutationDefaults = getPutOrdersOrderIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrdersOrderIdCompleteMutationKey() {
  return ['orders', '/orders/{orderId}/complete', 'POST'] as const
}

export function getPostOrdersOrderIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersOrderIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrdersOrderIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[1]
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
    const mutationDefaults = getPostOrdersOrderIdCompleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersOrderIdDeliverystateAtdeliveryaddressMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atdeliveryaddress', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateAtdeliveryaddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateAtdeliveryaddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.atdeliveryaddress.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateAtdeliveryaddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateAtdeliveryaddressMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateAtrestaurantMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atrestaurant', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateAtrestaurantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateAtrestaurantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.atrestaurant.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateAtrestaurant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateAtrestaurantMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateAtrestaurantetaMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atrestauranteta', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateAtrestaurantetaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateAtrestaurantetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.atrestauranteta.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateAtrestauranteta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateAtrestaurantetaMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateDeliveredMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/delivered', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateDeliveredMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateDeliveredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).deliverystate.delivered.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateDelivered<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateDeliveredMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateDriverassignedMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverassigned', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateDriverassignedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateDriverassignedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.driverassigned.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateDriverassigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateDriverassignedMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateDriverlocationMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverlocation', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateDriverlocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateDriverlocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.driverlocation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateDriverlocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateDriverlocationMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateDriverunassignedMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverunassigned', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateDriverunassignedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateDriverunassignedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)
        .deliverystate.driverunassigned.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateDriverunassigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateDriverunassignedMutationOptions<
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

export function getPutOrdersOrderIdDeliverystateOnitswayMutationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/onitsway', 'PUT'] as const
}

export function getPutOrdersOrderIdDeliverystateOnitswayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDeliverystateOnitswayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).deliverystate.onitsway.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDeliverystateOnitsway<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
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
    const mutationDefaults = getPutOrdersOrderIdDeliverystateOnitswayMutationOptions<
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

export function getPutOrdersOrderIdDuedateMutationKey() {
  return ['orders', '/orders/{orderId}/duedate', 'PUT'] as const
}

export function getPutOrdersOrderIdDuedateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdDuedateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).duedate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdDuedate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[1]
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
    const mutationDefaults = getPutOrdersOrderIdDuedateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersOrderIdIgnoreMutationKey() {
  return ['orders', '/orders/{orderId}/ignore', 'PUT'] as const
}

export function getPutOrdersOrderIdIgnoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdIgnoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).ignore.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdIgnore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[1]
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
    const mutationDefaults = getPutOrdersOrderIdIgnoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrdersOrderIdReadyforcollectionMutationKey() {
  return ['orders', '/orders/{orderId}/readyforcollection', 'POST'] as const
}

export function getPostOrdersOrderIdReadyforcollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersOrderIdReadyforcollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).readyforcollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrdersOrderIdReadyforcollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[1]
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
    const mutationDefaults = getPostOrdersOrderIdReadyforcollectionMutationOptions<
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

export function getPutOrdersOrderIdRejectMutationKey() {
  return ['orders', '/orders/{orderId}/reject', 'PUT'] as const
}

export function getPutOrdersOrderIdRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['reject']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['reject']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersOrderIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).reject.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersOrderIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['reject']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['reject']['put']>[1]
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
    const mutationDefaults = getPutOrdersOrderIdRejectMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseMutationKey() {
  return [
    'orders',
    '/orders/{tenant}/{orderId}/consumerqueries/lateorder/restaurantresponse',
    'POST',
  ] as const
}

export function getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateorder']['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.orders>
          >['consumerqueries']['lateorder']['restaurantresponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateorder']['restaurantresponse']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateorder']['restaurantresponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)(params2)
        .consumerqueries.lateorder.restaurantresponse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateorder']['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.orders>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.orders>
                >['consumerqueries']['lateorder']['restaurantresponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateorder']['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateorder']['restaurantresponse']['post']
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
      getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseMutationOptions<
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

export function getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseMutationKey() {
  return [
    'orders',
    '/orders/{tenant}/{orderId}/consumerqueries/lateordercompensation/restaurantresponse',
    'POST',
  ] as const
}

export function getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.orders>
          >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)(params2)
        .consumerqueries.lateordercompensation.restaurantresponse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.orders>
        >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.orders>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.orders>
                >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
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
      getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseMutationOptions<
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

export function getPostOrdersTenantOrderIdRestaurantqueriesCompensationMutationKey() {
  return ['orders', '/orders/{tenant}/{orderId}/restaurantqueries/compensation', 'POST'] as const
}

export function getPostOrdersTenantOrderIdRestaurantqueriesCompensationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersTenantOrderIdRestaurantqueriesCompensationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .orders(params)(params2)
        .restaurantqueries.compensation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrdersTenantOrderIdRestaurantqueriesCompensation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.orders>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.orders>
                >['restaurantqueries']['compensation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['restaurantqueries']['compensation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['restaurantqueries']['compensation']['post']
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
    const mutationDefaults = getPostOrdersTenantOrderIdRestaurantqueriesCompensationMutationOptions<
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

export function getPutRedeliveryRequestedMutationKey() {
  return ['redelivery-requested', '/redelivery-requested', 'PUT'] as const
}

export function getPutRedeliveryRequestedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['redelivery-requested']['put']>[0]
      options?: Parameters<(typeof client)['redelivery-requested']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRedeliveryRequestedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redelivery-requested'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRedeliveryRequested<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['redelivery-requested']['put']>[0]
            options?: Parameters<(typeof client)['redelivery-requested']['put']>[1]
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
    const mutationDefaults = getPutRedeliveryRequestedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRestaurantOfflineStatusMutationKey() {
  return ['restaurant-offline-status', '/restaurant-offline-status', 'PUT'] as const
}

export function getPutRestaurantOfflineStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['restaurant-offline-status']['put']>[0]
      options?: Parameters<(typeof client)['restaurant-offline-status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantOfflineStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['restaurant-offline-status'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantOfflineStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['restaurant-offline-status']['put']>[0]
            options?: Parameters<(typeof client)['restaurant-offline-status']['put']>[1]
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
    const mutationDefaults = getPutRestaurantOfflineStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRestaurantOnlineStatusMutationKey() {
  return ['restaurant-online-status', '/restaurant-online-status', 'PUT'] as const
}

export function getPutRestaurantOnlineStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['restaurant-online-status']['put']>[0]
      options?: Parameters<(typeof client)['restaurant-online-status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantOnlineStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['restaurant-online-status'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantOnlineStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['restaurant-online-status']['put']>[0]
            options?: Parameters<(typeof client)['restaurant-online-status']['put']>[1]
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
    const mutationDefaults = getPutRestaurantOnlineStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestaurantsBylatlongQueryKey(
  options: Parameters<typeof client.restaurants.bylatlong.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restaurants', '/restaurants/bylatlong', keyArgs] as const
}

export function getRestaurantsBylatlongQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>['error'], null>,
>(options: Parameters<typeof client.restaurants.bylatlong.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsBylatlongQueryKey>
  >({
    queryKey: getRestaurantsBylatlongQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.restaurants.bylatlong.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsBylatlong<
  TData = Extract<
    Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsBylatlongQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.restaurants.bylatlong.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRestaurantsBylatlongQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRestaurantsBypostcodePostcodeQueryKey(
  params: Parameters<typeof client.restaurants.bypostcode>[0],
  options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restaurants', '/restaurants/bypostcode/{postcode}', params, keyArgs] as const
}

export function getRestaurantsBypostcodePostcodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants.bypostcode>[0],
  options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsBypostcodePostcodeQueryKey>
  >({
    queryKey: getRestaurantsBypostcodePostcodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.restaurants
        .bypostcode(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsBypostcodePostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants.bypostcode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsBypostcodePostcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsBypostcodePostcodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRestaurantsDriverEtaMutationKey() {
  return ['restaurants', '/restaurants/driver/eta', 'PUT'] as const
}

export function getPutRestaurantsDriverEtaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restaurants.driver.eta.put>[0]
      options?: Parameters<typeof client.restaurants.driver.eta.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantsDriverEtaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restaurants.driver.eta.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsDriverEta<
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.restaurants.driver.eta.put>[0]
            options?: Parameters<typeof client.restaurants.driver.eta.put>[1]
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
    const mutationDefaults = getPutRestaurantsDriverEtaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/catalogue', params, params2] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/availabilities',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.availabilities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueAvailabilities<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.restaurants>
                >['catalogue']['availabilities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueAvailabilitiesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/categories',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.categories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueCategoriesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
    >['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/categories/{categoryId}/items',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
        >['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
        >['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
    >['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
          >['items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.categories(params3)
        .items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
        >['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
        >['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
                >['items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
      >['items']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueItemsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueItemsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['dealgroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['dealgroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['dealgroups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.items(params3)
        .dealgroups.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
                >['dealgroups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['dealgroups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['dealgroups']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['dealgroups']
    >['dealitemvariations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups/{dealGroupId}/dealitemvariations',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['dealgroups']
        >['dealitemvariations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['dealgroups']
        >['dealitemvariations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['dealgroups']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['dealgroups']
    >['dealitemvariations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['dealgroups']
          >['dealitemvariations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryKey
    >
  >({
    queryKey:
      getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.items(params3)
        .dealgroups(params4)
        .dealitemvariations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['dealgroups']
        >['dealitemvariations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['dealgroups']
        >['dealitemvariations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['dealgroups']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
                  >['dealgroups']
                >['dealitemvariations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']
      >['dealitemvariations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['modifiergroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/modifiergroups',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['modifiergroups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['modifiergroups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['modifiergroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['modifiergroups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.items(params3)
        .modifiergroups.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['modifiergroups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['modifiergroups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
                >['modifiergroups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['modifiergroups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['variations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/variations',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['variations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['variations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
    >['variations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
          >['variations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .catalogue.items(params3)
        .variations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['variations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['variations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
                >['variations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['variations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCustomerclaimsQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCustomerclaimsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCustomerclaimsQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCustomerclaimsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .customerclaims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCustomerclaims<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCustomerclaimsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsTenantRestaurantIdCustomerclaimsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
) {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .customerclaims(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdCustomerclaimsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsTenantRestaurantIdCustomerclaimsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseMutationKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse',
    'POST',
  ] as const
}

export function getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
          >['restaurantresponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .customerclaims(params3)
        .restaurantresponse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
                >['restaurantresponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['post']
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
      getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseMutationOptions<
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

export function getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationMutationKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse/justification',
    'PUT',
  ] as const
}

export function getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['justification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
          >['restaurantresponse']['justification']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['justification']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['justification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .customerclaims(params3)
        .restaurantresponse.justification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
        >['restaurantresponse']['justification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
                >['restaurantresponse']['justification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['justification']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['justification']['put']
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
      getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationMutationOptions<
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

export function getRestaurantsTenantRestaurantIdFeesQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/fees', params, params2] as const
}

export function getRestaurantsTenantRestaurantIdFeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdFeesQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdFeesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .fees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdFees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdFeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsTenantRestaurantIdFeesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestaurantsTenantRestaurantIdFeesMutationKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/fees', 'PUT'] as const
}

export function getPutRestaurantsTenantRestaurantIdFeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantsTenantRestaurantIdFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restaurants(params)(params2).fees.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsTenantRestaurantIdFees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']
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
    const mutationDefaults = getPutRestaurantsTenantRestaurantIdFeesMutationOptions<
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

export function getRestaurantsTenantRestaurantIdMenuQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/menu', params, params2] as const
}

export function getRestaurantsTenantRestaurantIdMenuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdMenuQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdMenuQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .menu.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdMenu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdMenuQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdMenuQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestaurantsTenantRestaurantIdMenuMutationKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/menu', 'PUT'] as const
}

export function getPutRestaurantsTenantRestaurantIdMenuMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantsTenantRestaurantIdMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restaurants(params)(params2).menu.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsTenantRestaurantIdMenu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[1]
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
    const mutationDefaults = getPutRestaurantsTenantRestaurantIdMenuMutationOptions<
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

export function getRestaurantsTenantRestaurantIdOrdertimesQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/ordertimes',
    params,
    params2,
  ] as const
}

export function getRestaurantsTenantRestaurantIdOrdertimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdOrdertimesQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdOrdertimesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .ordertimes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdOrdertimes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdOrdertimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestaurantsTenantRestaurantIdOrdertimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeMutationKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/ordertimes/{dayOfWeek}/{serviceType}',
    'PUT',
  ] as const
}

export function getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .ordertimes(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
              >['put']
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
      getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestaurantsTenantRestaurantIdServicetimesQueryKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/servicetimes',
    params,
    params2,
  ] as const
}

export function getRestaurantsTenantRestaurantIdServicetimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestaurantsTenantRestaurantIdServicetimesQueryKey>
  >({
    queryKey: getRestaurantsTenantRestaurantIdServicetimesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .servicetimes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestaurantsTenantRestaurantIdServicetimes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestaurantsTenantRestaurantIdServicetimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestaurantsTenantRestaurantIdServicetimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestaurantsTenantRestaurantIdServicetimesMutationKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/servicetimes', 'PUT'] as const
}

export function getPutRestaurantsTenantRestaurantIdServicetimesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestaurantsTenantRestaurantIdServicetimesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restaurants(params)(params2)
        .servicetimes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestaurantsTenantRestaurantIdServicetimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restaurants>[0],
  params2: () => Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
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
    const mutationDefaults = getPutRestaurantsTenantRestaurantIdServicetimesMutationOptions<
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

export function getSearchAutocompleteTenantQueryKey(
  params: Parameters<typeof client.search.autocomplete>[0],
  options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/autocomplete/{tenant}', params, keyArgs] as const
}

export function getSearchAutocompleteTenantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.autocomplete>[0],
  options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchAutocompleteTenantQueryKey>
  >({
    queryKey: getSearchAutocompleteTenantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search
        .autocomplete(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchAutocompleteTenant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.search.autocomplete>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchAutocompleteTenantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSearchAutocompleteTenantQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchRestaurantsTenantQueryKey(
  params: Parameters<typeof client.search.restaurants>[0],
  options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/restaurants/{tenant}', params, keyArgs] as const
}

export function getSearchRestaurantsTenantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.restaurants>[0],
  options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchRestaurantsTenantQueryKey>
  >({
    queryKey: getSearchRestaurantsTenantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search
        .restaurants(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchRestaurantsTenant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.search.restaurants>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchRestaurantsTenantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSearchRestaurantsTenantQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSendToPosFailedMutationKey() {
  return ['send-to-pos-failed', '/send-to-pos-failed', 'POST'] as const
}

export function getPostSendToPosFailedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['send-to-pos-failed']['post']>[0]
      options?: Parameters<(typeof client)['send-to-pos-failed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendToPosFailedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['send-to-pos-failed'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendToPosFailed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['send-to-pos-failed']['post']>[0]
            options?: Parameters<(typeof client)['send-to-pos-failed']['post']>[1]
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
    const mutationDefaults = getPostSendToPosFailedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TenantRestaurantsEventOfflineMutationKey() {
  return ['v1', '/v1/{tenant}/restaurants/event/offline', 'POST'] as const
}

export function getPostV1TenantRestaurantsEventOfflineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TenantRestaurantsEventOfflineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).restaurants.event.offline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TenantRestaurantsEventOffline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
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
    const mutationDefaults = getPostV1TenantRestaurantsEventOfflineMutationOptions<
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

export function getDeleteV1TenantRestaurantsIdEventOfflineMutationKey() {
  return ['v1', '/v1/{tenant}/restaurants/{id}/event/offline', 'DELETE'] as const
}

export function getDeleteV1TenantRestaurantsIdEventOfflineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['restaurants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TenantRestaurantsIdEventOfflineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .restaurants(params2)
        .event.offline.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1TenantRestaurantsIdEventOffline<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  params2: () => Parameters<ReturnType<typeof client.v1>['restaurants']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1>['restaurants']
                >['event']['offline']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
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
    const mutationDefaults = getDeleteV1TenantRestaurantsIdEventOfflineMutationOptions<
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

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryMutationKey() {
  return ['{tenant}', '/{tenant}/orders/{orderId}/queries/attempteddelivery', 'POST'] as const
}

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantOrdersOrderIdQueriesAttempteddeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .queries.attempteddelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTenantOrdersOrderIdQueriesAttempteddelivery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['orders']
                >['queries']['attempteddelivery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['post']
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
    const mutationDefaults = getPostTenantOrdersOrderIdQueriesAttempteddeliveryMutationOptions<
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

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderMutationKey() {
  return [
    '{tenant}',
    '/{tenant}/orders/{orderId}/queries/attempteddelivery/resolution/redeliverorder',
    'POST',
  ] as const
}

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orders']
        >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['orders']
          >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client>['orders']
        >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client>['orders']
        >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .queries.attempteddelivery.resolution.redeliverorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orders']
        >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['orders']
                >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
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
      getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderMutationOptions<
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
