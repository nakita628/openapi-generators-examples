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

export function getApiKey() {
  return ['api'] as const
}

export function getApiOrdersQueryKey(options?: Parameters<typeof client.api.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders', keyArgs] as const
}

export function getApiOrdersQueryOptions(options?: Parameters<typeof client.api.orders.get>[0]) {
  return {
    queryKey: getApiOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
          ReturnType<typeof getApiOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.orders.get({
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

export function getPostApiOrdersMutationKey() {
  return ['api', '/api/orders', 'POST'] as const
}

export function getPostApiOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.post>[0]
      options?: Parameters<typeof client.api.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.post>[0]
            options?: Parameters<typeof client.api.orders.post>[1]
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
  const mutationDefaults = getPostApiOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
) {
  return ['api', '/api/orders/{order_id}', toValue(params)] as const
}

export function getApiOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrdersOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrdersOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiOrdersOrderIdMutationKey() {
  return ['api', '/api/orders/{order_id}', 'PATCH'] as const
}

export function getPatchApiOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['patch']>[1]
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
  const mutationDefaults = getPatchApiOrdersOrderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOrdersOrderIdIncrementAuthorisationMutationKey() {
  return ['api', '/api/orders/{order_id}/increment-authorisation', 'POST'] as const
}

export function getPostApiOrdersOrderIdIncrementAuthorisationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.orders>['increment-authorisation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdIncrementAuthorisationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .orders(toValue(params))
        ['increment-authorisation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdIncrementAuthorisation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.orders>['increment-authorisation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.orders>['increment-authorisation']['post']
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
  const mutationDefaults = getPostApiOrdersOrderIdIncrementAuthorisationMutationOptions<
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

export function getPostApiOrdersOrderIdCaptureMutationKey() {
  return ['api', '/api/orders/{order_id}/capture', 'POST'] as const
}

export function getPostApiOrdersOrderIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders(toValue(params)).capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[1]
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
  const mutationDefaults = getPostApiOrdersOrderIdCaptureMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOrdersOrderIdCancelMutationKey() {
  return ['api', '/api/orders/{order_id}/cancel', 'POST'] as const
}

export function getPostApiOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[1]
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
  const mutationDefaults = getPostApiOrdersOrderIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOrdersOrderIdRefundMutationKey() {
  return ['api', '/api/orders/{order_id}/refund', 'POST'] as const
}

export function getPostApiOrdersOrderIdRefundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders(toValue(params)).refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[1]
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
  const mutationDefaults = getPostApiOrdersOrderIdRefundMutationOptions<TError, TOnMutateResult>(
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

export function getApiOrdersOrderIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
) {
  return ['api', '/api/orders/{order_id}/payments', toValue(params)] as const
}

export function getApiOrdersOrderIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOrdersOrderIdPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .orders(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrdersOrderIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrdersOrderIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrdersOrderIdPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .orders(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiOrdersOrderIdPaymentsMutationKey() {
  return ['api', '/api/orders/{order_id}/payments', 'POST'] as const
}

export function getPostApiOrdersOrderIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders(toValue(params)).payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[1]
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
  const mutationDefaults = getPostApiOrdersOrderIdPaymentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiCustomersQueryKey(options?: Parameters<typeof client.api.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/customers', keyArgs] as const
}

export function getApiCustomersQueryOptions(
  options?: Parameters<typeof client.api.customers.get>[0],
) {
  return {
    queryKey: getApiCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.customers.get({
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

export function getPostApiCustomersMutationKey() {
  return ['api', '/api/customers', 'POST'] as const
}

export function getPostApiCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.customers.post>[0]
      options?: Parameters<typeof client.api.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.customers.post>[0]
            options?: Parameters<typeof client.api.customers.post>[1]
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
  const mutationDefaults = getPostApiCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
) {
  return ['api', '/api/customers/{customer_id}', toValue(params)] as const
}

export function getApiCustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomersCustomerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomersCustomerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiCustomersCustomerIdMutationKey() {
  return ['api', '/api/customers/{customer_id}', 'DELETE'] as const
}

export function getDeleteApiCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.customers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteApiCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCustomersCustomerIdMutationKey() {
  return ['api', '/api/customers/{customer_id}', 'PATCH'] as const
}

export function getPatchApiCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.customers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.customers>['patch']>[1]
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
  const mutationDefaults = getPatchApiCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiCustomersCustomerIdPaymentMethodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/customers/{customer_id}/payment-methods', toValue(params), keyArgs] as const
}

export function getApiCustomersCustomerIdPaymentMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomersCustomerIdPaymentMethodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .customers(toValue(params))
        ['payment-methods'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomersCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCustomersCustomerIdPaymentMethodsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .customers(toValue(params))
          ['payment-methods'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
) {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .customers(toValue(params))
        ['payment-methods'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .customers(toValue(params))
          ['payment-methods'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey() {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .customers(toValue(params))
        ['payment-methods'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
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
  const mutationDefaults =
    getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey() {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    'PATCH',
  ] as const
}

export function getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .customers(toValue(params))
        ['payment-methods'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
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
  const mutationDefaults =
    getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getApiDisputesQueryKey(options?: Parameters<typeof client.api.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/disputes', keyArgs] as const
}

export function getApiDisputesQueryOptions(
  options?: Parameters<typeof client.api.disputes.get>[0],
) {
  return {
    queryKey: getApiDisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.disputes.get({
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

export function getApiDisputesDisputeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
) {
  return ['api', '/api/disputes/{dispute_id}', toValue(params)] as const
}

export function getApiDisputesDisputeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDisputesDisputeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDisputesDisputeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDisputesDisputeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiDisputesDisputeIdAcceptMutationKey() {
  return ['api', '/api/disputes/{dispute_id}/accept', 'POST'] as const
}

export function getPostApiDisputesDisputeIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDisputesDisputeIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.disputes(toValue(params)).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDisputesDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[1]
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
  const mutationDefaults = getPostApiDisputesDisputeIdAcceptMutationOptions<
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

export function getPostApiDisputesDisputeIdEvidencesMutationKey() {
  return ['api', '/api/disputes/{dispute_id}/evidences', 'POST'] as const
}

export function getPostApiDisputesDisputeIdEvidencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDisputesDisputeIdEvidencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .disputes(toValue(params))
        .evidences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDisputesDisputeIdEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[1]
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
  const mutationDefaults = getPostApiDisputesDisputeIdEvidencesMutationOptions<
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

export function getPostApiDisputesDisputeIdChallengeMutationKey() {
  return ['api', '/api/disputes/{dispute_id}/challenge', 'POST'] as const
}

export function getPostApiDisputesDisputeIdChallengeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDisputesDisputeIdChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .disputes(toValue(params))
        .challenge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDisputesDisputeIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[1]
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
  const mutationDefaults = getPostApiDisputesDisputeIdChallengeMutationOptions<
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

export function getApiPaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payments>[0]>,
) {
  return ['api', '/api/payments/{payment_id}', toValue(params)] as const
}

export function getApiPaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentsPaymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPaymentsPaymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubscriptionPlansQueryKey(
  options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscription-plans', keyArgs] as const
}

export function getApiSubscriptionPlansQueryOptions(
  options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0],
) {
  return {
    queryKey: getApiSubscriptionPlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['subscription-plans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionPlans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSubscriptionPlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['subscription-plans'].get({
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

export function getPostApiSubscriptionPlansMutationKey() {
  return ['api', '/api/subscription-plans', 'POST'] as const
}

export function getPostApiSubscriptionPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['subscription-plans']['post']>[0]
      options?: Parameters<(typeof client.api)['subscription-plans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['subscription-plans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptionPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['subscription-plans']['post']>[0]
            options?: Parameters<(typeof client.api)['subscription-plans']['post']>[1]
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
  const mutationDefaults = getPostApiSubscriptionPlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSubscriptionPlansSubscriptionPlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-plans']>[0]>,
) {
  return ['api', '/api/subscription-plans/{subscription_plan_id}', toValue(params)] as const
}

export function getApiSubscriptionPlansSubscriptionPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-plans']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubscriptionPlansSubscriptionPlanIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['subscription-plans'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionPlansSubscriptionPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-plans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionPlansSubscriptionPlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubscriptionPlansSubscriptionPlanIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['subscription-plans'](toValue(params)).get({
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

export function getApiSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscriptions', keyArgs] as const
}

export function getApiSubscriptionsQueryOptions(
  options?: Parameters<typeof client.api.subscriptions.get>[0],
) {
  return {
    queryKey: getApiSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.subscriptions.get({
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

export function getPostApiSubscriptionsMutationKey() {
  return ['api', '/api/subscriptions', 'POST'] as const
}

export function getPostApiSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.subscriptions.post>[0]
      options?: Parameters<typeof client.api.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.subscriptions.post>[0]
            options?: Parameters<typeof client.api.subscriptions.post>[1]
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
  const mutationDefaults = getPostApiSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
) {
  return ['api', '/api/subscriptions/{subscription_id}', toValue(params)] as const
}

export function getApiSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiSubscriptionsSubscriptionIdMutationKey() {
  return ['api', '/api/subscriptions/{subscription_id}', 'PATCH'] as const
}

export function getPatchApiSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.subscriptions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[1]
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
  const mutationDefaults = getPatchApiSubscriptionsSubscriptionIdMutationOptions<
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

export function getPostApiSubscriptionsSubscriptionIdCancelMutationKey() {
  return ['api', '/api/subscriptions/{subscription_id}/cancel', 'POST'] as const
}

export function getPostApiSubscriptionsSubscriptionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionsSubscriptionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[1]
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
  const mutationDefaults = getPostApiSubscriptionsSubscriptionIdCancelMutationOptions<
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

export function getPostApiSubscriptionsSubscriptionIdChangePlanMutationKey() {
  return ['api', '/api/subscriptions/{subscription_id}/change-plan', 'POST'] as const
}

export function getPostApiSubscriptionsSubscriptionIdChangePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionsSubscriptionIdChangePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        ['change-plan'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptionsSubscriptionIdChangePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.subscriptions>['change-plan']['post']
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
  const mutationDefaults = getPostApiSubscriptionsSubscriptionIdChangePlanMutationOptions<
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

export function getPostApiSubscriptionsSubscriptionIdChangeRenewalDateMutationKey() {
  return ['api', '/api/subscriptions/{subscription_id}/change-renewal-date', 'POST'] as const
}

export function getPostApiSubscriptionsSubscriptionIdChangeRenewalDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionsSubscriptionIdChangeRenewalDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        ['change-renewal-date'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptionsSubscriptionIdChangeRenewalDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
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
  const mutationDefaults = getPostApiSubscriptionsSubscriptionIdChangeRenewalDateMutationOptions<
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

export function getApiSubscriptionsSubscriptionIdCyclesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscriptions/{subscription_id}/cycles', toValue(params), keyArgs] as const
}

export function getApiSubscriptionsSubscriptionIdCyclesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubscriptionsSubscriptionIdCyclesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        .cycles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionsSubscriptionIdCycles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiSubscriptionsSubscriptionIdCyclesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subscriptions(toValue(params))
          .cycles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0]>,
) {
  return [
    'api',
    '/api/subscriptions/{subscription_id}/cycles/{cycle_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subscriptions(toValue(params))
        .cycles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionsSubscriptionIdCyclesCycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subscriptions(toValue(params))
          .cycles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubscriptionUsagesQueryKey(
  options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscription-usages', keyArgs] as const
}

export function getApiSubscriptionUsagesQueryOptions(
  options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0],
) {
  return {
    queryKey: getApiSubscriptionUsagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['subscription-usages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionUsages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionUsagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSubscriptionUsagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['subscription-usages'].get({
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

export function getPostApiSubscriptionUsagesMutationKey() {
  return ['api', '/api/subscription-usages', 'POST'] as const
}

export function getPostApiSubscriptionUsagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['subscription-usages']['post']>[0]
      options: Parameters<(typeof client.api)['subscription-usages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSubscriptionUsagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['subscription-usages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSubscriptionUsages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['subscription-usages']['post']>[0]
            options: Parameters<(typeof client.api)['subscription-usages']['post']>[1]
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
  const mutationDefaults = getPostApiSubscriptionUsagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSubscriptionUsagesUsageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>,
) {
  return ['api', '/api/subscription-usages/{usage_id}', toValue(params)] as const
}

export function getApiSubscriptionUsagesUsageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubscriptionUsagesUsageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['subscription-usages'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSubscriptionUsagesUsageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubscriptionUsagesUsageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubscriptionUsagesUsageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['subscription-usages'](toValue(params)).get({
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

export function getDeleteApiSubscriptionUsagesUsageIdMutationKey() {
  return ['api', '/api/subscription-usages/{usage_id}', 'DELETE'] as const
}

export function getDeleteApiSubscriptionUsagesUsageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSubscriptionUsagesUsageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['subscription-usages'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['subscription-usages']>['delete']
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
  const mutationDefaults = getDeleteApiSubscriptionUsagesUsageIdMutationOptions<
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

export function getPatchApiSubscriptionUsagesUsageIdMutationKey() {
  return ['api', '/api/subscription-usages/{usage_id}', 'PATCH'] as const
}

export function getPatchApiSubscriptionUsagesUsageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSubscriptionUsagesUsageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['subscription-usages'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['subscription-usages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[1]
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
  const mutationDefaults = getPatchApiSubscriptionUsagesUsageIdMutationOptions<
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

export function getApiPayoutsQueryKey(options?: Parameters<typeof client.api.payouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payouts', keyArgs] as const
}

export function getApiPayoutsQueryOptions(options?: Parameters<typeof client.api.payouts.get>[0]) {
  return {
    queryKey: getApiPayoutsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPayoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPayoutsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.payouts.get({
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

export function getApiPayoutsPayoutIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payouts>[0]>,
) {
  return ['api', '/api/payouts/{payout_id}', toValue(params)] as const
}

export function getApiPayoutsPayoutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payouts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPayoutsPayoutIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPayoutsPayoutIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPayoutsPayoutIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiReportRunsMutationKey() {
  return ['api', '/api/report-runs', 'POST'] as const
}

export function getPostApiReportRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['report-runs']['post']>[0]
      options?: Parameters<(typeof client.api)['report-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReportRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['report-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReportRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['report-runs']['post']>[0]
            options?: Parameters<(typeof client.api)['report-runs']['post']>[1]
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
  const mutationDefaults = getPostApiReportRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReportRunsReportRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
) {
  return ['api', '/api/report-runs/{report_run_id}', toValue(params)] as const
}

export function getApiReportRunsReportRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiReportRunsReportRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['report-runs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiReportRunsReportRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReportRunsReportRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiReportRunsReportRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['report-runs'](toValue(params)).get({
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

export function getApiReportRunsReportRunIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
) {
  return ['api', '/api/report-runs/{report_run_id}/file', toValue(params)] as const
}

export function getApiReportRunsReportRunIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiReportRunsReportRunIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['report-runs'](toValue(params)).file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiReportRunsReportRunIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['report-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReportRunsReportRunIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiReportRunsReportRunIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['report-runs'](toValue(params)).file.get({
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

export function getApiWebhooksQueryKey() {
  return ['api', '/api/webhooks'] as const
}

export function getApiWebhooksQueryOptions(
  options?: Parameters<typeof client.api.webhooks.get>[0],
) {
  return {
    queryKey: getApiWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.webhooks.get({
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

export function getPostApiWebhooksMutationKey() {
  return ['api', '/api/webhooks', 'POST'] as const
}

export function getPostApiWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webhooks.post>[0]
      options?: Parameters<typeof client.api.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.webhooks.post>[0]
            options?: Parameters<typeof client.api.webhooks.post>[1]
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
  const mutationDefaults = getPostApiWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
) {
  return ['api', '/api/webhooks/{webhook_id}', toValue(params)] as const
}

export function getApiWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiWebhooksWebhookIdMutationKey() {
  return ['api', '/api/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteApiWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteApiWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiWebhooksWebhookIdMutationKey() {
  return ['api', '/api/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchApiWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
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
  const mutationDefaults = getPatchApiWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiWebhooksWebhookIdRotateSigningSecretMutationKey() {
  return ['api', '/api/webhooks/{webhook_id}/rotate-signing-secret', 'POST'] as const
}

export function getPostApiWebhooksWebhookIdRotateSigningSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksWebhookIdRotateSigningSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .webhooks(toValue(params))
        ['rotate-signing-secret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooksWebhookIdRotateSigningSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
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
  const mutationDefaults = getPostApiWebhooksWebhookIdRotateSigningSecretMutationOptions<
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

export function getPostApiApplePayDomainsRegisterMutationKey() {
  return ['api', '/api/apple-pay/domains/register', 'POST'] as const
}

export function getPostApiApplePayDomainsRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[0]
      options?: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplePayDomainsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['apple-pay'].domains.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplePayDomainsRegister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[0]
            options?: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[1]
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
  const mutationDefaults = getPostApiApplePayDomainsRegisterMutationOptions<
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

export function getPostApiApplePayDomainsUnregisterMutationKey() {
  return ['api', '/api/apple-pay/domains/unregister', 'POST'] as const
}

export function getPostApiApplePayDomainsUnregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[0]
      options?: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplePayDomainsUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['apple-pay'].domains.unregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplePayDomainsUnregister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[0]
            options?: Parameters<
              (typeof client.api)['apple-pay']['domains']['unregister']['post']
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
  const mutationDefaults = getPostApiApplePayDomainsUnregisterMutationOptions<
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

export function getApiSynchronousWebhooksQueryKey() {
  return ['api', '/api/synchronous-webhooks'] as const
}

export function getApiSynchronousWebhooksQueryOptions(
  options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0],
) {
  return {
    queryKey: getApiSynchronousWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['synchronous-webhooks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSynchronousWebhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSynchronousWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSynchronousWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['synchronous-webhooks'].get({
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

export function getPostApiSynchronousWebhooksMutationKey() {
  return ['api', '/api/synchronous-webhooks', 'POST'] as const
}

export function getPostApiSynchronousWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[0]
      options?: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSynchronousWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['synchronous-webhooks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSynchronousWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[0]
            options?: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[1]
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
  const mutationDefaults = getPostApiSynchronousWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSynchronousWebhooksSynchronousWebhookIdMutationKey() {
  return ['api', '/api/synchronous-webhooks/{synchronous_webhook_id}', 'DELETE'] as const
}

export function getDeleteApiSynchronousWebhooksSynchronousWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['synchronous-webhooks']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSynchronousWebhooksSynchronousWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['synchronous-webhooks'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSynchronousWebhooksSynchronousWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['synchronous-webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']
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
  const mutationDefaults = getDeleteApiSynchronousWebhooksSynchronousWebhookIdMutationOptions<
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

export function getApiLocationsQueryKey(options?: Parameters<typeof client.api.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/locations', keyArgs] as const
}

export function getApiLocationsQueryOptions(
  options?: Parameters<typeof client.api.locations.get>[0],
) {
  return {
    queryKey: getApiLocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLocations<
  TData = Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.locations.get({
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

export function getPostApiLocationsMutationKey() {
  return ['api', '/api/locations', 'POST'] as const
}

export function getPostApiLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.locations.post>[0]
      options?: Parameters<typeof client.api.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.locations.post>[0]
            options?: Parameters<typeof client.api.locations.post>[1]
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
  const mutationDefaults = getPostApiLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLocationsLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>,
) {
  return ['api', '/api/locations/{location_id}', toValue(params)] as const
}

export function getApiLocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLocationsLocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationsLocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLocationsLocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiLocationsLocationIdMutationKey() {
  return ['api', '/api/locations/{location_id}', 'DELETE'] as const
}

export function getDeleteApiLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.locations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.locations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.locations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.locations>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLocationsLocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiLocationsLocationIdMutationKey() {
  return ['api', '/api/locations/{location_id}', 'PATCH'] as const
}

export function getPatchApiLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.locations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.locations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.locations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.locations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.locations>['patch']>[1]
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
  const mutationDefaults = getPatchApiLocationsLocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTerminalsQueryKey(options?: Parameters<typeof client.api.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/terminals', keyArgs] as const
}

export function getApiTerminalsQueryOptions(
  options?: Parameters<typeof client.api.terminals.get>[0],
) {
  return {
    queryKey: getApiTerminalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTerminalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTerminalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.terminals.get({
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

export function getPostApiOrdersOrderIdPaymentIntentsMutationKey() {
  return ['api', '/api/orders/{order_id}/payment-intents', 'POST'] as const
}

export function getPostApiOrdersOrderIdPaymentIntentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersOrderIdPaymentIntentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .orders(toValue(params))
        ['payment-intents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersOrderIdPaymentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[1]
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
  const mutationDefaults = getPostApiOrdersOrderIdPaymentIntentsMutationOptions<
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

export function getApiPaymentIntentsPaymentIntentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['payment-intents']>[0]>,
) {
  return ['api', '/api/payment-intents/{payment_intent_id}', toValue(params)] as const
}

export function getApiPaymentIntentsPaymentIntentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['payment-intents']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentIntentsPaymentIntentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['payment-intents'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPaymentIntentsPaymentIntentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['payment-intents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentIntentsPaymentIntentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPaymentIntentsPaymentIntentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['payment-intents'](toValue(params)).get({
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

export function getPostApiPaymentIntentsPaymentIntentIdCancelMutationKey() {
  return ['api', '/api/payment-intents/{payment_intent_id}/cancel', 'POST'] as const
}

export function getPostApiPaymentIntentsPaymentIntentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['payment-intents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentIntentsPaymentIntentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['payment-intents'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentIntentsPaymentIntentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['payment-intents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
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
  const mutationDefaults = getPostApiPaymentIntentsPaymentIntentIdCancelMutationOptions<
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
