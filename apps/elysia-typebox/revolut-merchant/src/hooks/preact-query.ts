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

export function getApiKey() {
  return ['api'] as const
}

export function getApiOrdersQueryKey(options?: Parameters<typeof client.api.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders', keyArgs] as const
}

export function getApiOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.api.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrdersQueryKey>
  >({
    queryKey: getApiOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.orders.post>[0]
          options?: Parameters<typeof client.api.orders.post>[1]
        },
        TOnMutateResult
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

export function getApiOrdersOrderIdQueryKey(params: Parameters<typeof client.api.orders>[0]) {
  return ['api', '/api/orders/{order_id}', params] as const
}

export function getApiOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrdersOrderIdQueryKey>
  >({
    queryKey: getApiOrdersOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params).patch(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
        .orders(params)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params).capture.post(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params).cancel.post(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params).refund.post(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.api.orders>[0],
) {
  return ['api', '/api/orders/{order_id}/payments', params] as const
}

export function getApiOrdersOrderIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrdersOrderIdPaymentsQueryKey>
  >({
    queryKey: getApiOrdersOrderIdPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .orders(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersOrderIdPaymentsQueryKey>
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
      ...getApiOrdersOrderIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOrdersOrderIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersOrderIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiOrdersOrderIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params).payments.post(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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

export function getApiCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomersQueryKey>
  >({
    queryKey: getApiCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.customers.post>[0]
          options?: Parameters<typeof client.api.customers.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.api.customers>[0],
) {
  return ['api', '/api/customers/{customer_id}', params] as const
}

export function getApiCustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomersCustomerIdQueryKey>
  >({
    queryKey: getApiCustomersCustomerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersCustomerIdQueryKey>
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
      ...getApiCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.customers>[0]) {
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
      const { data, error } = await client.api.customers(params).delete(body, options)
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
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.customers>[0]) {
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
      const { data, error } = await client.api.customers(params).patch(body, options)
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
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.api.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/customers/{customer_id}/payment-methods', params, keyArgs] as const
}

export function getApiCustomersCustomerIdPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsQueryKey>
  >({
    queryKey: getApiCustomersCustomerIdPaymentMethodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .customers(params)
        ['payment-methods'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsQueryKey>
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
      ...getApiCustomersCustomerIdPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCustomersCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCustomersCustomerIdPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
) {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    params,
    params2,
  ] as const
}

export function getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .customers(params)
        ['payment-methods'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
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
      ...getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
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
        .customers(params)
        ['payment-methods'](params2)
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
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
        .customers(params)
        ['payment-methods'](params2)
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
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    mutation?: Omit<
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

export function getApiDisputesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.disputes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDisputesQueryKey>
  >({
    queryKey: getApiDisputesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDisputesDisputeIdQueryKey(params: Parameters<typeof client.api.disputes>[0]) {
  return ['api', '/api/disputes/{dispute_id}', params] as const
}

export function getApiDisputesDisputeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDisputesDisputeIdQueryKey>
  >({
    queryKey: getApiDisputesDisputeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .disputes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisputesDisputeIdQueryKey>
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
      ...getApiDisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDisputesDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.disputes>[0]) {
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
      const { data, error } = await client.api.disputes(params).accept.post(body, options)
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
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.disputes>[0]) {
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
      const { data, error } = await client.api.disputes(params).evidences.post(body, options)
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
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.disputes>[0]) {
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
      const { data, error } = await client.api.disputes(params).challenge.post(body, options)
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
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: Omit<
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

export function getApiPaymentsPaymentIdQueryKey(params: Parameters<typeof client.api.payments>[0]) {
  return ['api', '/api/payments/{payment_id}', params] as const
}

export function getApiPaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payments>[0],
  options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentsPaymentIdQueryKey>
  >({
    queryKey: getApiPaymentsPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentsPaymentIdQueryKey>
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
      ...getApiPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getApiSubscriptionPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionPlansQueryKey>
  >({
    queryKey: getApiSubscriptionPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['subscription-plans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSubscriptionPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionPlans<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSubscriptionPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
) {
  return ['api', '/api/subscription-plans/{subscription_plan_id}', params] as const
}

export function getApiSubscriptionPlansSubscriptionPlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionPlansSubscriptionPlanIdQueryKey>
  >({
    queryKey: getApiSubscriptionPlansSubscriptionPlanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['subscription-plans'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionPlansSubscriptionPlanIdQueryKey>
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
      ...getApiSubscriptionPlansSubscriptionPlanIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionPlansSubscriptionPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionPlansSubscriptionPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubscriptionPlansSubscriptionPlanIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getApiSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionsQueryKey>
  >({
    queryKey: getApiSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.subscriptions.post>[0]
          options?: Parameters<typeof client.api.subscriptions.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.api.subscriptions>[0],
) {
  return ['api', '/api/subscriptions/{subscription_id}', params] as const
}

export function getApiSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getApiSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdQueryKey>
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
      ...getApiSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.subscriptions>[0]) {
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
      const { data, error } = await client.api.subscriptions(params).patch(body, options)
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.subscriptions>[0]) {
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
      const { data, error } = await client.api.subscriptions(params).cancel.post(body, options)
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.subscriptions>[0]) {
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
        .subscriptions(params)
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.subscriptions>[0]) {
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
        .subscriptions(params)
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscriptions/{subscription_id}/cycles', params, keyArgs] as const
}

export function getApiSubscriptionsSubscriptionIdCyclesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesQueryKey>
  >({
    queryKey: getApiSubscriptionsSubscriptionIdCyclesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subscriptions(params)
        .cycles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesQueryKey>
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
      ...getApiSubscriptionsSubscriptionIdCyclesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionsSubscriptionIdCycles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubscriptionsSubscriptionIdCyclesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey(
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
) {
  return ['api', '/api/subscriptions/{subscription_id}/cycles/{cycle_id}', params, params2] as const
}

export function getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryOptions<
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
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey>
  >({
    queryKey: getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subscriptions(params)
        .cycles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey>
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
      ...getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionsSubscriptionIdCyclesCycleId<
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
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getApiSubscriptionUsagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionUsagesQueryKey>
  >({
    queryKey: getApiSubscriptionUsagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['subscription-usages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSubscriptionUsagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionUsages<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSubscriptionUsagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
) {
  return ['api', '/api/subscription-usages/{usage_id}', params] as const
}

export function getApiSubscriptionUsagesUsageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubscriptionUsagesUsageIdQueryKey>
  >({
    queryKey: getApiSubscriptionUsagesUsageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['subscription-usages'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionUsagesUsageIdQueryKey>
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
      ...getApiSubscriptionUsagesUsageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubscriptionUsagesUsageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubscriptionUsagesUsageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubscriptionUsagesUsageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.api)['subscription-usages']>[0]) {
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
      const { data, error } = await client.api['subscription-usages'](params).delete(body, options)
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
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<(typeof client.api)['subscription-usages']>[0]) {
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
      const { data, error } = await client.api['subscription-usages'](params).patch(body, options)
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
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    mutation?: Omit<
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

export function getApiPayoutsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.payouts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPayoutsQueryKey>
  >({
    queryKey: getApiPayoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPayoutsPayoutIdQueryKey(params: Parameters<typeof client.api.payouts>[0]) {
  return ['api', '/api/payouts/{payout_id}', params] as const
}

export function getApiPayoutsPayoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payouts>[0],
  options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPayoutsPayoutIdQueryKey>
  >({
    queryKey: getApiPayoutsPayoutIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.api)['report-runs']>[0],
) {
  return ['api', '/api/report-runs/{report_run_id}', params] as const
}

export function getApiReportRunsReportRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportRunsReportRunIdQueryKey>
  >({
    queryKey: getApiReportRunsReportRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['report-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRunsReportRunIdQueryKey>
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
      ...getApiReportRunsReportRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReportRunsReportRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRunsReportRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReportRunsReportRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiReportRunsReportRunIdFileQueryKey(
  params: Parameters<(typeof client.api)['report-runs']>[0],
) {
  return ['api', '/api/report-runs/{report_run_id}/file', params] as const
}

export function getApiReportRunsReportRunIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportRunsReportRunIdFileQueryKey>
  >({
    queryKey: getApiReportRunsReportRunIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['report-runs'](params).file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRunsReportRunIdFileQueryKey>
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
      ...getApiReportRunsReportRunIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReportRunsReportRunIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRunsReportRunIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReportRunsReportRunIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiWebhooksQueryKey() {
  return ['api', '/api/webhooks'] as const
}

export function getApiWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksQueryKey>
  >({
    queryKey: getApiWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.webhooks.post>[0]
          options?: Parameters<typeof client.api.webhooks.post>[1]
        },
        TOnMutateResult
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

export function getApiWebhooksWebhookIdQueryKey(params: Parameters<typeof client.api.webhooks>[0]) {
  return ['api', '/api/webhooks/{webhook_id}', params] as const
}

export function getApiWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksWebhookIdQueryKey>
  >({
    queryKey: getApiWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksWebhookIdQueryKey>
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
      ...getApiWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.webhooks>[0]) {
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
      const { data, error } = await client.api.webhooks(params).delete(body, options)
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
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.webhooks>[0]) {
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
      const { data, error } = await client.api.webhooks(params).patch(body, options)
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
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.webhooks>[0]) {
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
        .webhooks(params)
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
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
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

export function getApiSynchronousWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSynchronousWebhooksQueryKey>
  >({
    queryKey: getApiSynchronousWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['synchronous-webhooks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSynchronousWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSynchronousWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSynchronousWebhooks<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSynchronousWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSynchronousWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.api)['synchronous-webhooks']>[0]) {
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
      const { data, error } = await client.api['synchronous-webhooks'](params).delete(body, options)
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
  params: Parameters<(typeof client.api)['synchronous-webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getApiLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationsQueryKey>
  >({
    queryKey: getApiLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocations<
  TData = Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLocations<
  TData = Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.locations.post>[0]
          options?: Parameters<typeof client.api.locations.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.api.locations>[0],
) {
  return ['api', '/api/locations/{location_id}', params] as const
}

export function getApiLocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationsLocationIdQueryKey>
  >({
    queryKey: getApiLocationsLocationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationsLocationIdQueryKey>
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
      ...getApiLocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.api.locations>[0]) {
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
      const { data, error } = await client.api.locations(params).delete(body, options)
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
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.api.locations>[0]) {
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
      const { data, error } = await client.api.locations(params).patch(body, options)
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
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    mutation?: Omit<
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

export function getApiTerminalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(options?: Parameters<typeof client.api.terminals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTerminalsQueryKey>
  >({
    queryKey: getApiTerminalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.api.orders>[0]) {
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
      const { data, error } = await client.api.orders(params)['payment-intents'].post(body, options)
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
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.api)['payment-intents']>[0],
) {
  return ['api', '/api/payment-intents/{payment_intent_id}', params] as const
}

export function getApiPaymentIntentsPaymentIntentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentIntentsPaymentIntentIdQueryKey>
  >({
    queryKey: getApiPaymentIntentsPaymentIntentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['payment-intents'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentIntentsPaymentIntentIdQueryKey>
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
      ...getApiPaymentIntentsPaymentIntentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentIntentsPaymentIntentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentIntentsPaymentIntentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentIntentsPaymentIntentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.api)['payment-intents']>[0]) {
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
      const { data, error } = await client.api['payment-intents'](params).cancel.post(body, options)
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
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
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
