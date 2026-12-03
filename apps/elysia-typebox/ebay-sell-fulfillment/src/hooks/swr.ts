import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOrderKey() {
  return ['order'] as const
}

export function getPaymentDisputeKey() {
  return ['payment_dispute'] as const
}

export function getPaymentDisputeSummaryKey() {
  return ['payment_dispute_summary'] as const
}

export function getGetOrderKey(options?: Parameters<typeof client.order.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order', '/order', keyArgs] as const
}

export function useGetOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrderKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrderKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderOrderIdKey(
  params: Parameters<typeof client.order>[0],
  options?: Parameters<ReturnType<typeof client.order>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order', '/order/{orderId}', params, keyArgs] as const
}

export function useGetOrderOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderOrderIdShippingFulfillmentKey(
  params: Parameters<typeof client.order>[0],
) {
  return ['order', '/order/{orderId}/shipping_fulfillment', params] as const
}

export function useGetOrderOrderIdShippingFulfillment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdShippingFulfillmentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order(params).shipping_fulfillment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderOrderIdShippingFulfillment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdShippingFulfillmentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order(params).shipping_fulfillment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderOrderIdShippingFulfillmentKey() {
  return ['order', '/order/{orderId}/shipping_fulfillment', 'POST'] as const
}

export function usePostOrderOrderIdShippingFulfillment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderOrderIdShippingFulfillmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[0]
            options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .order(params)
          .shipping_fulfillment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrderOrderIdShippingFulfillmentFulfillmentIdKey(
  params: Parameters<typeof client.order>[0],
  params2: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0],
) {
  return [
    'order',
    '/order/{orderId}/shipping_fulfillment/{fulfillmentId}',
    params,
    params2,
  ] as const
}

export function useGetOrderOrderIdShippingFulfillmentFulfillmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  params2: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdShippingFulfillmentFulfillmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .order(params)
          .shipping_fulfillment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderOrderIdShippingFulfillmentFulfillmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  params2: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderOrderIdShippingFulfillmentFulfillmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .order(params)
          .shipping_fulfillment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderOrderIdIssueRefundKey() {
  return ['order', '/order/{order_id}/issue_refund', 'POST'] as const
}

export function usePostOrderOrderIdIssueRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderOrderIdIssueRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[0]
            options?: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.order(params).issue_refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentDisputePaymentDisputeIdKey(
  params: Parameters<typeof client.payment_dispute>[0],
) {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}', params] as const
}

export function useGetPaymentDisputePaymentDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentDisputePaymentDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentDisputePaymentDisputeIdAcceptKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/accept', 'POST'] as const
}

export function usePostPaymentDisputePaymentDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentDisputePaymentDisputeIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payment_dispute(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentDisputePaymentDisputeIdActivityKey(
  params: Parameters<typeof client.payment_dispute>[0],
) {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/activity', params] as const
}

export function useGetPaymentDisputePaymentDisputeIdActivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdActivityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentDisputePaymentDisputeIdActivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdActivityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentDisputePaymentDisputeIdAddEvidenceKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/add_evidence', 'POST'] as const
}

export function usePostPaymentDisputePaymentDisputeIdAddEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentDisputePaymentDisputeIdAddEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.payment_dispute>['add_evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payment_dispute(params)
          .add_evidence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentDisputePaymentDisputeIdContestKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/contest', 'POST'] as const
}

export function usePostPaymentDisputePaymentDisputeIdContest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentDisputePaymentDisputeIdContestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payment_dispute(params)
          .contest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentDisputePaymentDisputeIdFetchEvidenceContentKey(
  params: Parameters<typeof client.payment_dispute>[0],
  options: Parameters<
    ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/fetch_evidence_content',
    params,
    keyArgs,
  ] as const
}

export function useGetPaymentDisputePaymentDisputeIdFetchEvidenceContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdFetchEvidenceContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .payment_dispute(params)
          .fetch_evidence_content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentDisputePaymentDisputeIdFetchEvidenceContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputePaymentDisputeIdFetchEvidenceContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .payment_dispute(params)
          .fetch_evidence_content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentDisputePaymentDisputeIdUpdateEvidenceKey() {
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/update_evidence',
    'POST',
  ] as const
}

export function usePostPaymentDisputePaymentDisputeIdUpdateEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.payment_dispute>['update_evidence']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentDisputePaymentDisputeIdUpdateEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.payment_dispute>['update_evidence']['post']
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
              ReturnType<typeof client.payment_dispute>['update_evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.payment_dispute>['update_evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payment_dispute(params)
          .update_evidence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileKey() {
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/upload_evidence_file',
    'POST',
  ] as const
}

export function usePostPaymentDisputePaymentDisputeIdUploadEvidenceFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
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
              ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payment_dispute(params)
          .upload_evidence_file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentDisputeSummaryKey(
  options?: Parameters<typeof client.payment_dispute_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_dispute_summary', '/payment_dispute_summary', keyArgs] as const
}

export function useGetPaymentDisputeSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_dispute_summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputeSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute_summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentDisputeSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_dispute_summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentDisputeSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_dispute_summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
