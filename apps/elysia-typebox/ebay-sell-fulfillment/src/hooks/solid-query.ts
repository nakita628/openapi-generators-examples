import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createOrder<
  TData = Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOrderOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.order>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrderOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderOrderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createOrderOrderIdShippingFulfillment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.order>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrderOrderIdShippingFulfillmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrderOrderIdShippingFulfillmentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOrderOrderIdShippingFulfillment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.order>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderOrderIdShippingFulfillmentMutationOptions<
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

export function createOrderOrderIdShippingFulfillmentFulfillmentId<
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
  params: () => Parameters<typeof client.order>[0],
  params2: () => Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrderOrderIdShippingFulfillmentFulfillmentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostOrderOrderIdIssueRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['issue_refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.order>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderOrderIdIssueRefundMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPaymentDisputePaymentDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentDisputePaymentDisputeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentDisputePaymentDisputeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPaymentDisputePaymentDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentDisputePaymentDisputeIdAcceptMutationOptions<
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

export function createPaymentDisputePaymentDisputeIdActivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentDisputePaymentDisputeIdActivityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentDisputePaymentDisputeIdActivityQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostPaymentDisputePaymentDisputeIdAddEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payment_dispute>['add_evidence']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.payment_dispute>['add_evidence']['post']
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
    const mutationDefaults = getPostPaymentDisputePaymentDisputeIdAddEvidenceMutationOptions<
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

export function createPostPaymentDisputePaymentDisputeIdContest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['contest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentDisputePaymentDisputeIdContestMutationOptions<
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

export function createPaymentDisputePaymentDisputeIdFetchEvidenceContent<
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
  params: () => Parameters<typeof client.payment_dispute>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostPaymentDisputePaymentDisputeIdUpdateEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payment_dispute>['update_evidence']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.payment_dispute>['update_evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.payment_dispute>['update_evidence']['post']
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
    const mutationDefaults = getPostPaymentDisputePaymentDisputeIdUpdateEvidenceMutationOptions<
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

export function createPostPaymentDisputePaymentDisputeIdUploadEvidenceFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payment_dispute>['upload_evidence_file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_dispute>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentDisputePaymentDisputeIdUploadEvidenceFileMutationOptions<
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

export function createPaymentDisputeSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_dispute_summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentDisputeSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_dispute_summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentDisputeSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
