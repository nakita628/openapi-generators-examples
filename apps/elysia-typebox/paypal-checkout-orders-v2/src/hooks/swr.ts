import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2CheckoutOrdersKey() {
  return ['v2', '/v2/checkout/orders', 'POST'] as const
}

export function usePostV2CheckoutOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.checkout.orders.post>[0]
      options?: Parameters<typeof client.v2.checkout.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.checkout.orders.post>[0]
        options?: Parameters<typeof client.v2.checkout.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.checkout.orders.post>[0]
            options?: Parameters<typeof client.v2.checkout.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CheckoutOrdersIdKey(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/checkout/orders/{id}', params, keyArgs] as const
}

export function useGetV2CheckoutOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CheckoutOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.checkout.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CheckoutOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CheckoutOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.checkout.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2CheckoutOrdersIdKey() {
  return ['v2', '/v2/checkout/orders/{id}', 'PATCH'] as const
}

export function usePatchV2CheckoutOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CheckoutOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout.orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CheckoutOrdersIdConfirmPaymentSourceKey() {
  return ['v2', '/v2/checkout/orders/{id}/confirm-payment-source', 'POST'] as const
}

export function usePostV2CheckoutOrdersIdConfirmPaymentSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersIdConfirmPaymentSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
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
              ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout
          .orders(params)
          ['confirm-payment-source'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CheckoutOrdersIdAuthorizeKey() {
  return ['v2', '/v2/checkout/orders/{id}/authorize', 'POST'] as const
}

export function usePostV2CheckoutOrdersIdAuthorize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersIdAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.checkout.orders>['authorize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout
          .orders(params)
          .authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CheckoutOrdersIdCaptureKey() {
  return ['v2', '/v2/checkout/orders/{id}/capture', 'POST'] as const
}

export function usePostV2CheckoutOrdersIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersIdCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout
          .orders(params)
          .capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CheckoutOrdersIdTrackKey() {
  return ['v2', '/v2/checkout/orders/{id}/track', 'POST'] as const
}

export function usePostV2CheckoutOrdersIdTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersIdTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout
          .orders(params)
          .track.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2CheckoutOrdersIdTrackersTrackerIdKey() {
  return ['v2', '/v2/checkout/orders/{id}/trackers/{tracker_id}', 'PATCH'] as const
}

export function usePatchV2CheckoutOrdersIdTrackersTrackerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.checkout.orders>['trackers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CheckoutOrdersIdTrackersTrackerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout
          .orders(params)
          .trackers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2CheckoutOrdersOrderUpdateCallbackKey() {
  return ['v2', '/v2/checkout/orders/order-update-callback', 'POST'] as const
}

export function usePostV2CheckoutOrdersOrderUpdateCallback<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[0]
      options?: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CheckoutOrdersOrderUpdateCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[0]
        options?: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[0]
            options?: Parameters<
              (typeof client.v2.checkout.orders)['order-update-callback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.checkout.orders['order-update-callback'].post(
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
