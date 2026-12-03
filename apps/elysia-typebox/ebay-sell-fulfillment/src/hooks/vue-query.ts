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

export function getOrderQueryOptions(options?: Parameters<typeof client.order.get>[0]) {
  return {
    queryKey: getOrderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.order.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrder<
  TData = Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.order.get>>, { error: null }>['data'],
          ReturnType<typeof getOrderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.order.get({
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

export function getOrderOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: Parameters<ReturnType<typeof client.order>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order', '/order/{orderId}', toValue(params), keyArgs] as const
}

export function getOrderOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: Parameters<ReturnType<typeof client.order>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrderOrderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .order(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrderOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrderOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrderOrderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .order(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrderOrderIdShippingFulfillmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
) {
  return ['order', '/order/{orderId}/shipping_fulfillment', toValue(params)] as const
}

export function getOrderOrderIdShippingFulfillmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: Parameters<ReturnType<typeof client.order>['shipping_fulfillment']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrderOrderIdShippingFulfillmentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .order(toValue(params))
        .shipping_fulfillment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrderOrderIdShippingFulfillmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrderOrderIdShippingFulfillmentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .order(toValue(params))
          .shipping_fulfillment.get({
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

export function getPostOrderOrderIdShippingFulfillmentMutationKey() {
  return ['order', '/order/{orderId}/shipping_fulfillment', 'POST'] as const
}

export function getPostOrderOrderIdShippingFulfillmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>) {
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
      const { data, error } = await client
        .order(toValue(params))
        .shipping_fulfillment.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0]>,
) {
  return [
    'order',
    '/order/{orderId}/shipping_fulfillment/{fulfillmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrderOrderIdShippingFulfillmentFulfillmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .order(toValue(params))
        .shipping_fulfillment(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.order>['shipping_fulfillment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.order>['shipping_fulfillment']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrderOrderIdShippingFulfillmentFulfillmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .order(toValue(params))
          .shipping_fulfillment(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>) {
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
      const { data, error } = await client.order(toValue(params)).issue_refund.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.order>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
) {
  return ['payment_dispute', '/payment_dispute/{payment_dispute_id}', toValue(params)] as const
}

export function getPaymentDisputePaymentDisputeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: Parameters<ReturnType<typeof client.payment_dispute>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentDisputePaymentDisputeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDisputePaymentDisputeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentDisputePaymentDisputeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_dispute(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>) {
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
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .accept.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
) {
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/activity',
    toValue(params),
  ] as const
}

export function getPaymentDisputePaymentDisputeIdActivityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: Parameters<ReturnType<typeof client.payment_dispute>['activity']['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentDisputePaymentDisputeIdActivityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_dispute>['activity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDisputePaymentDisputeIdActivityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentDisputePaymentDisputeIdActivityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_dispute(toValue(params))
          .activity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>) {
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
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .add_evidence.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>) {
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
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .contest.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options: Parameters<
    ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'payment_dispute',
    '/payment_dispute/{payment_dispute_id}/fetch_evidence_content',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options: Parameters<
    ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_dispute(toValue(params))
        .fetch_evidence_content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payment_dispute>['fetch_evidence_content']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPaymentDisputePaymentDisputeIdFetchEvidenceContentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_dispute(toValue(params))
          .fetch_evidence_content.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>) {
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
        .payment_dispute(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>) {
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
        .payment_dispute(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_dispute>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentDisputeSummaryQueryOptions(
  options?: Parameters<typeof client.payment_dispute_summary.get>[0],
) {
  return {
    queryKey: getPaymentDisputeSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_dispute_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.payment_dispute_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDisputeSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_dispute_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentDisputeSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_dispute_summary.get({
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
