import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAcceptanceRequestedKey() {
  return ['acceptance-requested', '/acceptance-requested', 'POST'] as const
}

export function usePostAcceptanceRequested<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['acceptance-requested']['post']>[0]
      options?: Parameters<(typeof client)['acceptance-requested']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAcceptanceRequestedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['acceptance-requested']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['acceptance-requested']['post']>[0]
        options?: Parameters<(typeof client)['acceptance-requested']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['acceptance-requested']['post']>[0]
            options?: Parameters<(typeof client)['acceptance-requested']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['acceptance-requested'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAttemptedDeliveryQueryResolvedKey() {
  return ['attempted-delivery-query-resolved', '/attempted-delivery-query-resolved', 'PUT'] as const
}

export function usePutAttemptedDeliveryQueryResolved<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[0]
      options?: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAttemptedDeliveryQueryResolvedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attempted-delivery-query-resolved']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[0]
        options?: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[0]
            options?: Parameters<(typeof client)['attempted-delivery-query-resolved']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attempted-delivery-query-resolved'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckoutTenantCheckoutIdKey(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
) {
  return ['checkout', '/checkout/{tenant}/{checkoutId}', params, params2] as const
}

export function useGetCheckoutTenantCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutTenantCheckoutIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkout(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckoutTenantCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutTenantCheckoutIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkout(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCheckoutTenantCheckoutIdKey() {
  return ['checkout', '/checkout/{tenant}/{checkoutId}', 'PATCH'] as const
}

export function usePatchCheckoutTenantCheckoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout>[0],
  params2: Parameters<ReturnType<typeof client.checkout>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCheckoutTenantCheckoutIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checkout>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.checkout>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkout(params)(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckoutTenantCheckoutIdFulfilmentAvailabletimesKey(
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

export function useGetCheckoutTenantCheckoutIdFulfilmentAvailabletimes<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutTenantCheckoutIdFulfilmentAvailabletimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .checkout(params)(params2)
          .fulfilment.availabletimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckoutTenantCheckoutIdFulfilmentAvailabletimes<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutTenantCheckoutIdFulfilmentAvailabletimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.checkout>>['fulfilment']['availabletimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .checkout(params)(params2)
          .fulfilment.availabletimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumersTenantKey(
  params: Parameters<typeof client.consumers>[0],
  options: Parameters<ReturnType<typeof client.consumers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumers', '/consumers/{tenant}', params, keyArgs] as const
}

export function useGetConsumersTenant<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumersTenant<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConsumersTenantKey() {
  return ['consumers', '/consumers/{tenant}', 'POST'] as const
}

export function usePostConsumersTenant<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumersTenantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumersTenantMeCommunicationPreferencesKey(
  params: Parameters<typeof client.consumers>[0],
) {
  return ['consumers', '/consumers/{tenant}/me/communication-preferences', params] as const
}

export function useGetConsumersTenantMeCommunicationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.consumers>['me']['communication-preferences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantMeCommunicationPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumersTenantMeCommunicationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.consumers>['me']['communication-preferences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantMeCommunicationPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumersTenantMeCommunicationPreferencesTypeKey(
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

export function useGetConsumersTenantMeCommunicationPreferencesType<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantMeCommunicationPreferencesTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumersTenantMeCommunicationPreferencesType<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumersTenantMeCommunicationPreferencesTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConsumersTenantMeCommunicationPreferencesTypeKey() {
  return ['consumers', '/consumers/{tenant}/me/communication-preferences/{type}', 'PUT'] as const
}

export function usePutConsumersTenantMeCommunicationPreferencesType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumersTenantMeCommunicationPreferencesTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.consumers>['me']['communication-preferences']>['put']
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
                ReturnType<typeof client.consumers>['me']['communication-preferences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['me']['communication-preferences']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelKey() {
  return [
    'consumers',
    '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    'POST',
  ] as const
}

export function usePostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel<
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
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'](params2)
          .subscribedChannels(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelKey() {
  return [
    'consumers',
    '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    'DELETE',
  ] as const
}

export function useDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel<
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
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['me']['communication-preferences']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.consumers>['me']['communication-preferences']
    >['subscribedChannels']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .consumers(params)
          .me['communication-preferences'](params2)
          .subscribedChannels(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDeliveryFailedKey() {
  return ['delivery-failed', '/delivery-failed', 'PUT'] as const
}

export function usePutDeliveryFailed<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['delivery-failed']['put']>[0]
      options?: Parameters<(typeof client)['delivery-failed']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveryFailedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['delivery-failed']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['delivery-failed']['put']>[0]
        options?: Parameters<(typeof client)['delivery-failed']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['delivery-failed']['put']>[0]
            options?: Parameters<(typeof client)['delivery-failed']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['delivery-failed'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeliveryFeesTenantKey(
  params: Parameters<(typeof client)['delivery-fees']>[0],
  options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery-fees', '/delivery-fees/{tenant}', params, keyArgs] as const
}

export function useGetDeliveryFeesTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['delivery-fees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryFeesTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['delivery-fees'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryFeesTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['delivery-fees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['delivery-fees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryFeesTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['delivery-fees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['delivery-fees'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeliveryEstimateKey(
  options: Parameters<typeof client.delivery.estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery', '/delivery/estimate', keyArgs] as const
}

export function useGetDeliveryEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.estimate.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delivery.estimate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.delivery.estimate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryEstimateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.delivery.estimate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.estimate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.estimate.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delivery.estimate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.delivery.estimate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryEstimateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.delivery.estimate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.estimate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeliveryPoolsKey() {
  return ['delivery', '/delivery/pools'] as const
}

export function useGetDeliveryPools<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.delivery.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeliveryPoolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryPools<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.delivery.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeliveryPoolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.delivery.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeliveryPoolsKey() {
  return ['delivery', '/delivery/pools', 'POST'] as const
}

export function usePostDeliveryPools<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery.pools.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.delivery.pools.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.delivery.pools.post>[0]
      options?: Parameters<typeof client.delivery.pools.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeliveryPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.delivery.pools.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.delivery.pools.post>[0]
        options?: Parameters<typeof client.delivery.pools.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.delivery.pools.post>[0]
            options?: Parameters<typeof client.delivery.pools.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery.pools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeliveryPoolsDeliveryPoolIdKey(
  params: Parameters<typeof client.delivery.pools>[0],
) {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', params] as const
}

export function useGetDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.delivery.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryPoolsDeliveryPoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.delivery.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryPoolsDeliveryPoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDeliveryPoolsDeliveryPoolIdKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'PUT'] as const
}

export function usePutDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveryPoolsDeliveryPoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.delivery.pools>['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery.pools(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeliveryPoolsDeliveryPoolIdKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'DELETE'] as const
}

export function useDeleteDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeliveryPoolsDeliveryPoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery.pools(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDeliveryPoolsDeliveryPoolIdKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}', 'PATCH'] as const
}

export function usePatchDeliveryPoolsDeliveryPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDeliveryPoolsDeliveryPoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery.pools(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeliveryPoolsDeliveryPoolIdAvailabilityRelativeKey(
  params: Parameters<typeof client.delivery.pools>[0],
) {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/availability/relative', params] as const
}

export function useGetDeliveryPoolsDeliveryPoolIdAvailabilityRelative<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.delivery.pools>['availability']['relative']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryPoolsDeliveryPoolIdAvailabilityRelativeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery
          .pools(params)
          .availability.relative.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryPoolsDeliveryPoolIdAvailabilityRelative<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.delivery.pools>['availability']['relative']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveryPoolsDeliveryPoolIdAvailabilityRelativeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delivery
          .pools(params)
          .availability.relative.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/availability/relative', 'PUT'] as const
}

export function usePutDeliveryPoolsDeliveryPoolIdAvailabilityRelative<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveryPoolsDeliveryPoolIdAvailabilityRelativeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.delivery.pools>['availability']['relative']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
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
              ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.delivery.pools>['availability']['relative']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery
          .pools(params)
          .availability.relative.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDeliveryPoolsDeliveryPoolIdHoursKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/hours', 'PUT'] as const
}

export function usePutDeliveryPoolsDeliveryPoolIdHours<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveryPoolsDeliveryPoolIdHoursKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['hours']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['hours']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery.pools(params).hours.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDeliveryPoolsDeliveryPoolIdRestaurantsKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/restaurants', 'PUT'] as const
}

export function usePutDeliveryPoolsDeliveryPoolIdRestaurants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveryPoolsDeliveryPoolIdRestaurantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery
          .pools(params)
          .restaurants.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsKey() {
  return ['delivery', '/delivery/pools/{deliveryPoolId}/restaurants', 'DELETE'] as const
}

export function useDeleteDeliveryPoolsDeliveryPoolIdRestaurants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeliveryPoolsDeliveryPoolIdRestaurantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.delivery.pools>['restaurants']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.delivery.pools>['restaurants']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.delivery
          .pools(params)
          .restaurants.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverAssignedToDeliveryKey() {
  return ['driver-assigned-to-delivery', '/driver-assigned-to-delivery', 'PUT'] as const
}

export function usePutDriverAssignedToDelivery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[0]
      options?: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverAssignedToDeliveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-assigned-to-delivery']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[0]
        options?: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[0]
            options?: Parameters<(typeof client)['driver-assigned-to-delivery']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-assigned-to-delivery'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverAtDeliveryAddressKey() {
  return ['driver-at-delivery-address', '/driver-at-delivery-address', 'PUT'] as const
}

export function usePutDriverAtDeliveryAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-at-delivery-address']['put']>[0]
      options?: Parameters<(typeof client)['driver-at-delivery-address']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverAtDeliveryAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-at-delivery-address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-at-delivery-address']['put']>[0]
        options?: Parameters<(typeof client)['driver-at-delivery-address']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-at-delivery-address']['put']>[0]
            options?: Parameters<(typeof client)['driver-at-delivery-address']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-at-delivery-address'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverAtRestaurantKey() {
  return ['driver-at-restaurant', '/driver-at-restaurant', 'PUT'] as const
}

export function usePutDriverAtRestaurant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-at-restaurant']['put']>[0]
      options?: Parameters<(typeof client)['driver-at-restaurant']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverAtRestaurantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-at-restaurant']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-at-restaurant']['put']>[0]
        options?: Parameters<(typeof client)['driver-at-restaurant']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-at-restaurant']['put']>[0]
            options?: Parameters<(typeof client)['driver-at-restaurant']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-at-restaurant'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverHasDeliveredOrderKey() {
  return ['driver-has-delivered-order', '/driver-has-delivered-order', 'PUT'] as const
}

export function usePutDriverHasDeliveredOrder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-has-delivered-order']['put']>[0]
      options?: Parameters<(typeof client)['driver-has-delivered-order']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverHasDeliveredOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-has-delivered-order']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-has-delivered-order']['put']>[0]
        options?: Parameters<(typeof client)['driver-has-delivered-order']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-has-delivered-order']['put']>[0]
            options?: Parameters<(typeof client)['driver-has-delivered-order']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-has-delivered-order'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverLocationKey() {
  return ['driver-location', '/driver-location', 'PUT'] as const
}

export function usePutDriverLocation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['driver-location']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-location']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-location']['put']>[0]
      options?: Parameters<(typeof client)['driver-location']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-location']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-location']['put']>[0]
        options?: Parameters<(typeof client)['driver-location']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-location']['put']>[0]
            options?: Parameters<(typeof client)['driver-location']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-location'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDriverOnTheirWayToDeliveryAddressKey() {
  return [
    'driver-on-their-way-to-delivery-address',
    '/driver-on-their-way-to-delivery-address',
    'PUT',
  ] as const
}

export function usePutDriverOnTheirWayToDeliveryAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[0]
      options?: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDriverOnTheirWayToDeliveryAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['driver-on-their-way-to-delivery-address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[0]
        options?: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['driver-on-their-way-to-delivery-address']['put']>[0]
            options?: Parameters<
              (typeof client)['driver-on-their-way-to-delivery-address']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['driver-on-their-way-to-delivery-address'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLateOrderCompensationQueryKey() {
  return ['late-order-compensation-query', '/late-order-compensation-query', 'POST'] as const
}

export function usePostLateOrderCompensationQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['late-order-compensation-query']['post']>[0]
      options?: Parameters<(typeof client)['late-order-compensation-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLateOrderCompensationQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['late-order-compensation-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['late-order-compensation-query']['post']>[0]
        options?: Parameters<(typeof client)['late-order-compensation-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['late-order-compensation-query']['post']>[0]
            options?: Parameters<(typeof client)['late-order-compensation-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['late-order-compensation-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLateOrderQueryKey() {
  return ['late-order-query', '/late-order-query', 'POST'] as const
}

export function usePostLateOrderQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client)['late-order-query']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['late-order-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['late-order-query']['post']>[0]
      options?: Parameters<(typeof client)['late-order-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLateOrderQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['late-order-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['late-order-query']['post']>[0]
        options?: Parameters<(typeof client)['late-order-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['late-order-query']['post']>[0]
            options?: Parameters<(typeof client)['late-order-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['late-order-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMenuIngestionCompleteKey() {
  return ['menu-ingestion-complete', '/menu-ingestion-complete', 'POST'] as const
}

export function usePostMenuIngestionComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['menu-ingestion-complete']['post']>[0]
      options?: Parameters<(typeof client)['menu-ingestion-complete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMenuIngestionCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['menu-ingestion-complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['menu-ingestion-complete']['post']>[0]
        options?: Parameters<(typeof client)['menu-ingestion-complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['menu-ingestion-complete']['post']>[0]
            options?: Parameters<(typeof client)['menu-ingestion-complete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['menu-ingestion-complete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderAcceptedKey() {
  return ['order-accepted', '/order-accepted', 'POST'] as const
}

export function usePostOrderAccepted<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-accepted']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-accepted']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-accepted']['post']>[0]
      options?: Parameters<(typeof client)['order-accepted']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderAcceptedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-accepted']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-accepted']['post']>[0]
        options?: Parameters<(typeof client)['order-accepted']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-accepted']['post']>[0]
            options?: Parameters<(typeof client)['order-accepted']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-accepted'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderCancelledKey() {
  return ['order-cancelled', '/order-cancelled', 'POST'] as const
}

export function usePostOrderCancelled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-cancelled']['post']>[0]
      options?: Parameters<(typeof client)['order-cancelled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderCancelledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-cancelled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-cancelled']['post']>[0]
        options?: Parameters<(typeof client)['order-cancelled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-cancelled']['post']>[0]
            options?: Parameters<(typeof client)['order-cancelled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-cancelled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderEligibleForRestaurantCompensationKey() {
  return [
    'order-eligible-for-restaurant-compensation',
    '/order-eligible-for-restaurant-compensation',
    'POST',
  ] as const
}

export function usePostOrderEligibleForRestaurantCompensation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-eligible-for-restaurant-compensation']['post']>[0]
      options?: Parameters<(typeof client)['order-eligible-for-restaurant-compensation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderEligibleForRestaurantCompensationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-eligible-for-restaurant-compensation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-eligible-for-restaurant-compensation']['post']>[0]
        options?: Parameters<
          (typeof client)['order-eligible-for-restaurant-compensation']['post']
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
              (typeof client)['order-eligible-for-restaurant-compensation']['post']
            >[0]
            options?: Parameters<
              (typeof client)['order-eligible-for-restaurant-compensation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['order-eligible-for-restaurant-compensation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrderIsReadyForPickupKey() {
  return ['order-is-ready-for-pickup', '/order-is-ready-for-pickup', 'PUT'] as const
}

export function usePutOrderIsReadyForPickup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[0]
      options?: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrderIsReadyForPickupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-is-ready-for-pickup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[0]
        options?: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[0]
            options?: Parameters<(typeof client)['order-is-ready-for-pickup']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-is-ready-for-pickup'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderReadyForPreparationAsyncKey() {
  return [
    'order-ready-for-preparation-async',
    '/order-ready-for-preparation-async',
    'POST',
  ] as const
}

export function usePostOrderReadyForPreparationAsync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[0]
      options?: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderReadyForPreparationAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-ready-for-preparation-async']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[0]
        options?: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[0]
            options?: Parameters<(typeof client)['order-ready-for-preparation-async']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-ready-for-preparation-async'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderReadyForPreparationSyncKey() {
  return ['order-ready-for-preparation-sync', '/order-ready-for-preparation-sync', 'POST'] as const
}

export function usePostOrderReadyForPreparationSync<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[0]
      options?: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderReadyForPreparationSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-ready-for-preparation-sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[0]
        options?: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[0]
            options?: Parameters<(typeof client)['order-ready-for-preparation-sync']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-ready-for-preparation-sync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderRejectedKey() {
  return ['order-rejected', '/order-rejected', 'POST'] as const
}

export function usePostOrderRejected<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order-rejected']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-rejected']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-rejected']['post']>[0]
      options?: Parameters<(typeof client)['order-rejected']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderRejectedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-rejected']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-rejected']['post']>[0]
        options?: Parameters<(typeof client)['order-rejected']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-rejected']['post']>[0]
            options?: Parameters<(typeof client)['order-rejected']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-rejected'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrderRequiresDeliveryAcceptanceKey() {
  return [
    'order-requires-delivery-acceptance',
    '/order-requires-delivery-acceptance',
    'PUT',
  ] as const
}

export function usePutOrderRequiresDeliveryAcceptance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[0]
      options?: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrderRequiresDeliveryAcceptanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-requires-delivery-acceptance']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[0]
        options?: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[0]
            options?: Parameters<(typeof client)['order-requires-delivery-acceptance']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-requires-delivery-acceptance'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderTimeUpdatedKey() {
  return ['order-time-updated', '/order-time-updated', 'POST'] as const
}

export function usePostOrderTimeUpdated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order-time-updated']['post']>[0]
      options?: Parameters<(typeof client)['order-time-updated']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderTimeUpdatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order-time-updated']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order-time-updated']['post']>[0]
        options?: Parameters<(typeof client)['order-time-updated']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order-time-updated']['post']>[0]
            options?: Parameters<(typeof client)['order-time-updated']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order-time-updated'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function usePostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.post>[0]
        options?: Parameters<typeof client.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.post>[0]
            options?: Parameters<typeof client.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersDeliverystateDriverlocationKey() {
  return ['orders', '/orders/deliverystate/driverlocation', 'PUT'] as const
}

export function usePutOrdersDeliverystateDriverlocation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.deliverystate.driverlocation.put>[0]
      options?: Parameters<typeof client.orders.deliverystate.driverlocation.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersDeliverystateDriverlocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orders.deliverystate.driverlocation.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.deliverystate.driverlocation.put>[0]
        options?: Parameters<typeof client.orders.deliverystate.driverlocation.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.deliverystate.driverlocation.put>[0]
            options?: Parameters<typeof client.orders.deliverystate.driverlocation.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.deliverystate.driverlocation.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdAcceptKey() {
  return ['orders', '/orders/{orderId}/accept', 'PUT'] as const
}

export function usePutOrdersOrderIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['accept']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['accept']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['accept']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['accept']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['accept']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders>['accept']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['accept']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).accept.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdCancelKey() {
  return ['orders', '/orders/{orderId}/cancel', 'PUT'] as const
}

export function usePutOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersOrderIdCompleteKey() {
  return ['orders', '/orders/{orderId}/complete', 'POST'] as const
}

export function usePostOrdersOrderIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersOrderIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['complete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateAtdeliveryaddressKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atdeliveryaddress', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateAtdeliveryaddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateAtdeliveryaddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atdeliveryaddress']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.atdeliveryaddress.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateAtrestaurantKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atrestaurant', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateAtrestaurant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateAtrestaurantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestaurant']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.atrestaurant.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateAtrestaurantetaKey() {
  return ['orders', '/orders/{orderId}/deliverystate/atrestauranteta', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateAtrestauranteta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateAtrestaurantetaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['atrestauranteta']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.atrestauranteta.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateDeliveredKey() {
  return ['orders', '/orders/{orderId}/deliverystate/delivered', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateDelivered<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateDeliveredKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['deliverystate']['delivered']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['delivered']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.delivered.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateDriverassignedKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverassigned', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateDriverassigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateDriverassignedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverassigned']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.driverassigned.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateDriverlocationKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverlocation', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateDriverlocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateDriverlocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverlocation']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.driverlocation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateDriverunassignedKey() {
  return ['orders', '/orders/{orderId}/deliverystate/driverunassigned', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateDriverunassigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateDriverunassignedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['driverunassigned']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.driverunassigned.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDeliverystateOnitswayKey() {
  return ['orders', '/orders/{orderId}/deliverystate/onitsway', 'PUT'] as const
}

export function usePutOrdersOrderIdDeliverystateOnitsway<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDeliverystateOnitswayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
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
              ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.orders>['deliverystate']['onitsway']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .deliverystate.onitsway.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdDuedateKey() {
  return ['orders', '/orders/{orderId}/duedate', 'PUT'] as const
}

export function usePutOrdersOrderIdDuedate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdDuedateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['duedate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['duedate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).duedate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdIgnoreKey() {
  return ['orders', '/orders/{orderId}/ignore', 'PUT'] as const
}

export function usePutOrdersOrderIdIgnore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdIgnoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['ignore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['ignore']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).ignore.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersOrderIdReadyforcollectionKey() {
  return ['orders', '/orders/{orderId}/readyforcollection', 'POST'] as const
}

export function usePostOrdersOrderIdReadyforcollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersOrderIdReadyforcollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['readyforcollection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['readyforcollection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)
          .readyforcollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrdersOrderIdRejectKey() {
  return ['orders', '/orders/{orderId}/reject', 'PUT'] as const
}

export function usePutOrdersOrderIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['reject']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['reject']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrdersOrderIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['reject']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['reject']['put']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['reject']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders>['reject']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['reject']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).reject.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseKey() {
  return [
    'orders',
    '/orders/{tenant}/{orderId}/consumerqueries/lateorder/restaurantresponse',
    'POST',
  ] as const
}

export function usePostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse<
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
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateorder']['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateorder']['restaurantresponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)(params2)
          .consumerqueries.lateorder.restaurantresponse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseKey() {
  return [
    'orders',
    '/orders/{tenant}/{orderId}/consumerqueries/lateordercompensation/restaurantresponse',
    'POST',
  ] as const
}

export function usePostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse<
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
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['consumerqueries']['lateordercompensation']['restaurantresponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)(params2)
          .consumerqueries.lateordercompensation.restaurantresponse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersTenantOrderIdRestaurantqueriesCompensationKey() {
  return ['orders', '/orders/{tenant}/{orderId}/restaurantqueries/compensation', 'POST'] as const
}

export function usePostOrdersTenantOrderIdRestaurantqueriesCompensation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersTenantOrderIdRestaurantqueriesCompensationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.orders>>['restaurantqueries']['compensation']['post']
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
                ReturnType<typeof client.orders>
              >['restaurantqueries']['compensation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.orders>
              >['restaurantqueries']['compensation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orders(params)(params2)
          .restaurantqueries.compensation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRedeliveryRequestedKey() {
  return ['redelivery-requested', '/redelivery-requested', 'PUT'] as const
}

export function usePutRedeliveryRequested<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['redelivery-requested']['put']>[0]
      options?: Parameters<(typeof client)['redelivery-requested']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRedeliveryRequestedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['redelivery-requested']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['redelivery-requested']['put']>[0]
        options?: Parameters<(typeof client)['redelivery-requested']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['redelivery-requested']['put']>[0]
            options?: Parameters<(typeof client)['redelivery-requested']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['redelivery-requested'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRestaurantOfflineStatusKey() {
  return ['restaurant-offline-status', '/restaurant-offline-status', 'PUT'] as const
}

export function usePutRestaurantOfflineStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['restaurant-offline-status']['put']>[0]
      options?: Parameters<(typeof client)['restaurant-offline-status']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantOfflineStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['restaurant-offline-status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['restaurant-offline-status']['put']>[0]
        options?: Parameters<(typeof client)['restaurant-offline-status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['restaurant-offline-status']['put']>[0]
            options?: Parameters<(typeof client)['restaurant-offline-status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['restaurant-offline-status'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRestaurantOnlineStatusKey() {
  return ['restaurant-online-status', '/restaurant-online-status', 'PUT'] as const
}

export function usePutRestaurantOnlineStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['restaurant-online-status']['put']>[0]
      options?: Parameters<(typeof client)['restaurant-online-status']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantOnlineStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['restaurant-online-status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['restaurant-online-status']['put']>[0]
        options?: Parameters<(typeof client)['restaurant-online-status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['restaurant-online-status']['put']>[0]
            options?: Parameters<(typeof client)['restaurant-online-status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['restaurant-online-status'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsBylatlongKey(
  options: Parameters<typeof client.restaurants.bylatlong.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restaurants', '/restaurants/bylatlong', keyArgs] as const
}

export function useGetRestaurantsBylatlong<
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.restaurants.bylatlong.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsBylatlongKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants.bylatlong.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsBylatlong<
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.restaurants.bylatlong.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsBylatlongKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.restaurants.bylatlong.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants.bylatlong.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsBypostcodePostcodeKey(
  params: Parameters<typeof client.restaurants.bypostcode>[0],
  options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restaurants', '/restaurants/bypostcode/{postcode}', params, keyArgs] as const
}

export function useGetRestaurantsBypostcodePostcode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants.bypostcode>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsBypostcodePostcodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants.bypostcode(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsBypostcodePostcode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants.bypostcode>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restaurants.bypostcode>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsBypostcodePostcodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restaurants.bypostcode>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants.bypostcode(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestaurantsDriverEtaKey() {
  return ['restaurants', '/restaurants/driver/eta', 'PUT'] as const
}

export function usePutRestaurantsDriverEta<
  TError = Exclude<Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restaurants.driver.eta.put>[0]
      options?: Parameters<typeof client.restaurants.driver.eta.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantsDriverEtaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.restaurants.driver.eta.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restaurants.driver.eta.put>[0]
        options?: Parameters<typeof client.restaurants.driver.eta.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restaurants.driver.eta.put>[0]
            options?: Parameters<typeof client.restaurants.driver.eta.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.restaurants.driver.eta.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/catalogue', params, params2] as const
}

export function useGetRestaurantsTenantRestaurantIdCatalogue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueAvailabilitiesKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueAvailabilities<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueAvailabilitiesKey(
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
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.availabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueAvailabilities<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueAvailabilitiesKey(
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
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['availabilities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.availabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueCategoriesKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueCategories<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueCategoriesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueCategories<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueCategoriesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
      >['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
            >['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.categories(params3)
          .items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
      >['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItemsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['categories']
            >['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.categories(params3)
          .items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueItemsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['dealgroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['dealgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .dealgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['dealgroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['dealgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .dealgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']
      >['dealitemvariations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsKey(
            params,
            params2,
            params3,
            params4,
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
              >['dealgroups']
            >['dealitemvariations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .dealgroups(params4)
          .dealitemvariations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
        >['dealgroups']
      >['dealitemvariations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariationsKey(
            params,
            params2,
            params3,
            params4,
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
              >['dealgroups']
            >['dealitemvariations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .dealgroups(params4)
          .dealitemvariations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['modifiergroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['modifiergroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .modifiergroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['modifiergroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroupsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['modifiergroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .modifiergroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsKey(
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

export function useGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['variations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['variations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .variations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
      >['variations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariationsKey(
            params,
            params2,
            params3,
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
            ReturnType<
              ReturnType<ReturnType<typeof client.restaurants>>['catalogue']['items']
            >['variations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .catalogue.items(params3)
          .variations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCustomerclaimsKey(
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

export function useGetRestaurantsTenantRestaurantIdCustomerclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCustomerclaimsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCustomerclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCustomerclaimsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdCustomerclaimsIdKey(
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

export function useGetRestaurantsTenantRestaurantIdCustomerclaimsId<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCustomerclaimsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdCustomerclaimsId<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdCustomerclaimsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse',
    'POST',
  ] as const
}

export function usePostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse<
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
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims(params3)
          .restaurantresponse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse/justification',
    'PUT',
  ] as const
}

export function usePutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification<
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
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustificationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['justification']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restaurants>>['customerclaims']
              >['restaurantresponse']['justification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .customerclaims(params3)
          .restaurantresponse.justification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdFeesKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/fees', params, params2] as const
}

export function useGetRestaurantsTenantRestaurantIdFees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdFeesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants(params)(params2).fees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdFees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdFeesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants(params)(params2).fees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestaurantsTenantRestaurantIdFeesKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/fees', 'PUT'] as const
}

export function usePutRestaurantsTenantRestaurantIdFees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantsTenantRestaurantIdFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restaurants>>['fees']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .fees.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdMenuKey(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
) {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/menu', params, params2] as const
}

export function useGetRestaurantsTenantRestaurantIdMenu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdMenuKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants(params)(params2).menu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdMenu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdMenuKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restaurants(params)(params2).menu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestaurantsTenantRestaurantIdMenuKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/menu', 'PUT'] as const
}

export function usePutRestaurantsTenantRestaurantIdMenu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantsTenantRestaurantIdMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['menu']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .menu.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdOrdertimesKey(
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

export function useGetRestaurantsTenantRestaurantIdOrdertimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdOrdertimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .ordertimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdOrdertimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdOrdertimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .ordertimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeKey() {
  return [
    'restaurants',
    '/restaurants/{tenant}/{restaurantId}/ordertimes/{dayOfWeek}/{serviceType}',
    'PUT',
  ] as const
}

export function usePutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType<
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
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['ordertimes']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .ordertimes(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestaurantsTenantRestaurantIdServicetimesKey(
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

export function useGetRestaurantsTenantRestaurantIdServicetimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdServicetimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .servicetimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestaurantsTenantRestaurantIdServicetimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestaurantsTenantRestaurantIdServicetimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .servicetimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestaurantsTenantRestaurantIdServicetimesKey() {
  return ['restaurants', '/restaurants/{tenant}/{restaurantId}/servicetimes', 'PUT'] as const
}

export function usePutRestaurantsTenantRestaurantIdServicetimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restaurants>[0],
  params2: Parameters<ReturnType<typeof client.restaurants>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestaurantsTenantRestaurantIdServicetimesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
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
              ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restaurants>>['servicetimes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restaurants(params)(params2)
          .servicetimes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchAutocompleteTenantKey(
  params: Parameters<typeof client.search.autocomplete>[0],
  options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/autocomplete/{tenant}', params, keyArgs] as const
}

export function useGetSearchAutocompleteTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.autocomplete>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchAutocompleteTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.autocomplete(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchAutocompleteTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.autocomplete>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.autocomplete>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchAutocompleteTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.autocomplete(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchRestaurantsTenantKey(
  params: Parameters<typeof client.search.restaurants>[0],
  options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/restaurants/{tenant}', params, keyArgs] as const
}

export function useGetSearchRestaurantsTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.restaurants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchRestaurantsTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.restaurants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchRestaurantsTenant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.restaurants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search.restaurants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchRestaurantsTenantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.restaurants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.restaurants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSendToPosFailedKey() {
  return ['send-to-pos-failed', '/send-to-pos-failed', 'POST'] as const
}

export function usePostSendToPosFailed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['send-to-pos-failed']['post']>[0]
      options?: Parameters<(typeof client)['send-to-pos-failed']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendToPosFailedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['send-to-pos-failed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['send-to-pos-failed']['post']>[0]
        options?: Parameters<(typeof client)['send-to-pos-failed']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['send-to-pos-failed']['post']>[0]
            options?: Parameters<(typeof client)['send-to-pos-failed']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['send-to-pos-failed'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TenantRestaurantsEventOfflineKey() {
  return ['v1', '/v1/{tenant}/restaurants/event/offline', 'POST'] as const
}

export function usePostV1TenantRestaurantsEventOffline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TenantRestaurantsEventOfflineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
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
              ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1>['restaurants']['event']['offline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .restaurants.event.offline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TenantRestaurantsIdEventOfflineKey() {
  return ['v1', '/v1/{tenant}/restaurants/{id}/event/offline', 'DELETE'] as const
}

export function useDeleteV1TenantRestaurantsIdEventOffline<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['restaurants']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TenantRestaurantsIdEventOfflineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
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
              ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v1>['restaurants']>['event']['offline']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .restaurants(params2)
          .event.offline.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryKey() {
  return ['{tenant}', '/{tenant}/orders/{orderId}/queries/attempteddelivery', 'POST'] as const
}

export function usePostTenantOrdersOrderIdQueriesAttempteddelivery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTenantOrdersOrderIdQueriesAttempteddeliveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['queries']['attempteddelivery']['post']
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
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .queries.attempteddelivery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderKey() {
  return [
    '{tenant}',
    '/{tenant}/orders/{orderId}/queries/attempteddelivery/resolution/redeliverorder',
    'POST',
  ] as const
}

export function usePostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder<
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['queries']['attempteddelivery']['resolution']['redeliverorder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .queries.attempteddelivery.resolution.redeliverorder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
