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

export function getOrderKey() {
  return ['order'] as const
}

export function getPaymentDisputeKey() {
  return ['payment_dispute'] as const
}

export function getPaymentDisputeSummaryKey() {
  return ['payment_dispute_summary'] as const
}

export function getOrderQueryKey(options?: Parameters<typeof client.order.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order', '/order', keyArgs] as const
}

export function getOrderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(options?: Parameters<typeof client.order.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrderQueryKey>
  >({
    queryKey: getOrderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.order.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrder<
  TData = Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrder<
  TData = Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrderOrderIdQueryKey(
  params: Parameters<typeof client.order>[0],
  options?: Parameters<ReturnType<typeof client.order>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order', '/order/{orderId}', params, keyArgs] as const
}

export function getOrderOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order>[0],
  options?: Parameters<ReturnType<typeof client.order>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrderOrderIdQueryKey>
  >({
    queryKey: getOrderOrderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .order(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrderOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrderOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrderOrderIdShippingFulfillmentQueryKey(
  params: Parameters<typeof client.order>[0],
) {
  return ['order', '/order/{orderId}/shipping_fulfillment', params] as const
}

export function getOrderOrderIdShippingFulfillmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderOrderIdShippingFulfillmentQueryKey>
  >({
    queryKey: getOrderOrderIdShippingFulfillmentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .order(params)
        .shipping_fulfillment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrderOrderIdShippingFulfillment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdShippingFulfillmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrderOrderIdShippingFulfillmentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrderOrderIdShippingFulfillment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdShippingFulfillmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrderOrderIdShippingFulfillmentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrderOrderIdShippingFulfillmentMutationKey() {
  return ['order', '/order/{orderId}/shipping_fulfillment', 'POST'] as const
}

export function getPostOrderOrderIdShippingFulfillmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.order>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderOrderIdShippingFulfillmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.order(params).shipping_fulfillment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrderOrderIdShippingFulfillment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrderOrderIdShippingFulfillmentMutationOptions<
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

export function getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey(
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

export function getOrderOrderIdShippingFulfillmentFulfillmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.order>[0],
  params2: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey>
  >({
    queryKey: getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .order(params)
        .shipping_fulfillment(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrderOrderIdShippingFulfillmentFulfillmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrderOrderIdShippingFulfillmentFulfillmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrderOrderIdShippingFulfillmentFulfillmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrderOrderIdShippingFulfillmentFulfillmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrderOrderIdIssueRefundMutationKey() {
  return ['order', '/order/{order_id}/issue_refund', 'POST'] as const
}

export function getPostOrderOrderIdIssueRefundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.order>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[0]
      options?: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderOrderIdIssueRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.order(params).issue_refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrderOrderIdIssueRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.order>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[0]
          options?: Parameters<ReturnType<typeof client.order>['issue_refund']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrderOrderIdIssueRefundMutationOptions<TError, TOnMutateResult>(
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

export function getPaymentDisputePaymentDisputeIdQueryKey(
  params: Parameters<typeof client.payment_dispute>[0],
) {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}', params] as const
}

export function getPaymentDisputePaymentDisputeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentDisputePaymentDisputeIdQueryKey>
  >({
    queryKey: getPaymentDisputePaymentDisputeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_dispute(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentDisputePaymentDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentDisputePaymentDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentDisputePaymentDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentDisputePaymentDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPaymentDisputePaymentDisputeIdAcceptMutationKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/accept', 'POST'] as const
}

export function getPostPaymentDisputePaymentDisputeIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_dispute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDisputePaymentDisputeIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_dispute(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDisputePaymentDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.payment_dispute>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentDisputePaymentDisputeIdAcceptMutationOptions<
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

export function getPaymentDisputePaymentDisputeIdActivityQueryKey(
  params: Parameters<typeof client.payment_dispute>[0],
) {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/activity', params] as const
}

export function getPaymentDisputePaymentDisputeIdActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentDisputePaymentDisputeIdActivityQueryKey>
  >({
    queryKey: getPaymentDisputePaymentDisputeIdActivityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_dispute(params)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentDisputePaymentDisputeIdActivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentDisputePaymentDisputeIdActivityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentDisputePaymentDisputeIdActivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentDisputePaymentDisputeIdActivityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPaymentDisputePaymentDisputeIdAddEvidenceMutationKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/add_evidence', 'POST'] as const
}

export function getPostPaymentDisputePaymentDisputeIdAddEvidenceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_dispute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDisputePaymentDisputeIdAddEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_dispute(params).add_evidence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDisputePaymentDisputeIdAddEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
          options?: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentDisputePaymentDisputeIdAddEvidenceMutationOptions<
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

export function getPostPaymentDisputePaymentDisputeIdContestMutationKey() {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}/contest', 'POST'] as const
}

export function getPostPaymentDisputePaymentDisputeIdContestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_dispute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDisputePaymentDisputeIdContestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_dispute(params).contest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDisputePaymentDisputeIdContest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[0]
          options?: Parameters<ReturnType<typeof client.payment_dispute>['contest']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentDisputePaymentDisputeIdContestMutationOptions<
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

export function getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey(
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

export function getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options: Parameters<
    ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey>
  >({
    queryKey: getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_dispute(params)
        .fetch_evidence_content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentDisputePaymentDisputeIdFetchEvidenceContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentDisputePaymentDisputeIdFetchEvidenceContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPaymentDisputePaymentDisputeIdUpdateEvidenceMutationKey() {
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/update_evidence',
    'POST',
  ] as const
}

export function getPostPaymentDisputePaymentDisputeIdUpdateEvidenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_dispute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDisputePaymentDisputeIdUpdateEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .payment_dispute(params)
        .update_evidence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDisputePaymentDisputeIdUpdateEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.payment_dispute>['update_evidence']['post']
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
  const mutationDefaults = getPostPaymentDisputePaymentDisputeIdUpdateEvidenceMutationOptions<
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

export function getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileMutationKey() {
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/upload_evidence_file',
    'POST',
  ] as const
}

export function getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_dispute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .payment_dispute(params)
        .upload_evidence_file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDisputePaymentDisputeIdUploadEvidenceFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment_dispute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']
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
  const mutationDefaults = getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileMutationOptions<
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

export function getPaymentDisputeSummaryQueryKey(
  options?: Parameters<typeof client.payment_dispute_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_dispute_summary', '/payment_dispute_summary', keyArgs] as const
}

export function getPaymentDisputeSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.payment_dispute_summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentDisputeSummaryQueryKey>
  >({
    queryKey: getPaymentDisputeSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_dispute_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentDisputeSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputeSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_dispute_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentDisputeSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentDisputeSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentDisputeSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_dispute_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentDisputeSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
