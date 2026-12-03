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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2CheckoutOrdersMutationKey() {
  return ['v2', '/v2/checkout/orders', 'POST'] as const
}

export function getPostV2CheckoutOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.checkout.orders.post>[0]
      options?: Parameters<typeof client.v2.checkout.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.checkout.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.checkout.orders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.checkout.orders.post>[0]
          options?: Parameters<typeof client.v2.checkout.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CheckoutOrdersIdQueryKey(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/checkout/orders/{id}', params, keyArgs] as const
}

export function getV2CheckoutOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CheckoutOrdersIdQueryKey>
  >({
    queryKey: getV2CheckoutOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.checkout
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CheckoutOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CheckoutOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CheckoutOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CheckoutOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CheckoutOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CheckoutOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV2CheckoutOrdersIdMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}', 'PATCH'] as const
}

export function getPatchV2CheckoutOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.checkout.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CheckoutOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CheckoutOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CheckoutOrdersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2CheckoutOrdersIdConfirmPaymentSourceMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}/confirm-payment-source', 'POST'] as const
}

export function getPostV2CheckoutOrdersIdConfirmPaymentSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.checkout.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersIdConfirmPaymentSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout
        .orders(params)
        ['confirm-payment-source'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrdersIdConfirmPaymentSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.checkout.orders>['confirm-payment-source']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersIdConfirmPaymentSourceMutationOptions<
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

export function getPostV2CheckoutOrdersIdAuthorizeMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}/authorize', 'POST'] as const
}

export function getPostV2CheckoutOrdersIdAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.checkout.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersIdAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders(params).authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrdersIdAuthorize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['authorize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersIdAuthorizeMutationOptions<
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

export function getPostV2CheckoutOrdersIdCaptureMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}/capture', 'POST'] as const
}

export function getPostV2CheckoutOrdersIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.checkout.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders(params).capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrdersIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['capture']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersIdCaptureMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2CheckoutOrdersIdTrackMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}/track', 'POST'] as const
}

export function getPostV2CheckoutOrdersIdTrackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.checkout.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersIdTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders(params).track.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrdersIdTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.checkout.orders>['track']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.checkout.orders>['track']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersIdTrackMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2CheckoutOrdersIdTrackersTrackerIdMutationKey() {
  return ['v2', '/v2/checkout/orders/{id}/trackers/{tracker_id}', 'PATCH'] as const
}

export function getPatchV2CheckoutOrdersIdTrackersTrackerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.checkout.orders>['trackers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CheckoutOrdersIdTrackersTrackerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout
        .orders(params)
        .trackers(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CheckoutOrdersIdTrackersTrackerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.checkout.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.checkout.orders>['trackers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.checkout.orders>['trackers']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CheckoutOrdersIdTrackersTrackerIdMutationOptions<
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

export function getPostV2CheckoutOrdersOrderUpdateCallbackMutationKey() {
  return ['v2', '/v2/checkout/orders/order-update-callback', 'POST'] as const
}

export function getPostV2CheckoutOrdersOrderUpdateCallbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[0]
      options?: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CheckoutOrdersOrderUpdateCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.checkout.orders['order-update-callback'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CheckoutOrdersOrderUpdateCallback<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.checkout.orders)['order-update-callback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.checkout.orders)['order-update-callback']['post']>[0]
          options?: Parameters<
            (typeof client.v2.checkout.orders)['order-update-callback']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CheckoutOrdersOrderUpdateCallbackMutationOptions<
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
