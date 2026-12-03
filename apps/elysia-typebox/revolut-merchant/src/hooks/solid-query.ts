import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createApiOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.post>[0]
            options?: Parameters<typeof client.api.orders.post>[1]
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
    const mutationDefaults = getPostApiOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrdersOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrdersOrderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPatchApiOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiOrdersOrderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOrdersOrderIdIncrementAuthorisation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdIncrementAuthorisationMutationOptions<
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

export function createPostApiOrdersOrderIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdCaptureMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOrdersOrderIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdRefundMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiOrdersOrderIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiOrdersOrderIdPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrdersOrderIdPaymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiOrdersOrderIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdPaymentsMutationOptions<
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

export function createApiCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.customers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.customers.post>[0]
            options?: Parameters<typeof client.api.customers.post>[1]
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
    const mutationDefaults = getPostApiCustomersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCustomersCustomerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomersCustomerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCustomersCustomerIdMutationOptions<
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

export function createPatchApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiCustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiCustomersCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCustomersCustomerIdPaymentMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomersCustomerIdPaymentMethodsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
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
  params: () => Parameters<typeof client.api.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomersCustomerIdPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function createPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function createApiDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiDisputesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.disputes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDisputesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiDisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.disputes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDisputesDisputeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiDisputesDisputeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiDisputesDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.disputes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDisputesDisputeIdAcceptMutationOptions<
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

export function createPostApiDisputesDisputeIdEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.disputes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDisputesDisputeIdEvidencesMutationOptions<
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

export function createPostApiDisputesDisputeIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.disputes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDisputesDisputeIdChallengeMutationOptions<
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

export function createApiPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.payments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPaymentsPaymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPaymentsPaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSubscriptionPlans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubscriptionPlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSubscriptionPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionPlansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiSubscriptionPlansSubscriptionPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionPlansSubscriptionPlanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubscriptionPlansSubscriptionPlanIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchApiSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiSubscriptionsSubscriptionIdMutationOptions<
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

export function createPostApiSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionsSubscriptionIdCancelMutationOptions<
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

export function createPostApiSubscriptionsSubscriptionIdChangePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionsSubscriptionIdChangePlanMutationOptions<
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

export function createPostApiSubscriptionsSubscriptionIdChangeRenewalDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionsSubscriptionIdChangeRenewalDateMutationOptions<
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

export function createApiSubscriptionsSubscriptionIdCycles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubscriptionsSubscriptionIdCyclesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSubscriptionsSubscriptionIdCyclesCycleId<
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
  params: () => Parameters<typeof client.api.subscriptions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubscriptionsSubscriptionIdCyclesCycleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSubscriptionUsages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionUsagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubscriptionUsagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSubscriptionUsages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSubscriptionUsagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiSubscriptionUsagesUsageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubscriptionUsagesUsageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubscriptionUsagesUsageIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSubscriptionUsagesUsageIdMutationOptions<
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

export function createPatchApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiSubscriptionUsagesUsageIdMutationOptions<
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

export function createApiPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPayoutsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payouts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPayoutsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.payouts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPayoutsPayoutIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPayoutsPayoutIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiReportRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiReportRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiReportRunsReportRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['report-runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReportRunsReportRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiReportRunsReportRunIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiReportRunsReportRunIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['report-runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReportRunsReportRunIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiReportRunsReportRunIdFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.webhooks.post>[0]
            options?: Parameters<typeof client.api.webhooks.post>[1]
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
    const mutationDefaults = getPostApiWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWebhooksWebhookIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWebhooksWebhookIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiWebhooksWebhookIdRotateSigningSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiWebhooksWebhookIdRotateSigningSecretMutationOptions<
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

export function createPostApiApplePayDomainsRegister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiApplePayDomainsRegisterMutationOptions<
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

export function createPostApiApplePayDomainsUnregister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiApplePayDomainsUnregisterMutationOptions<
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

export function createApiSynchronousWebhooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSynchronousWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSynchronousWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSynchronousWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSynchronousWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiSynchronousWebhooksSynchronousWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['synchronous-webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSynchronousWebhooksSynchronousWebhookIdMutationOptions<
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

export function createApiLocations<
  TData = Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.locations.post>[0]
            options?: Parameters<typeof client.api.locations.post>[1]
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
    const mutationDefaults = getPostApiLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.locations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationsLocationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationsLocationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.locations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLocationsLocationIdMutationOptions<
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

export function createPatchApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.locations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLocationsLocationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTerminalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.terminals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTerminalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiOrdersOrderIdPaymentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOrdersOrderIdPaymentIntentsMutationOptions<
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

export function createApiPaymentIntentsPaymentIntentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['payment-intents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPaymentIntentsPaymentIntentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPaymentIntentsPaymentIntentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiPaymentIntentsPaymentIntentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['payment-intents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPaymentIntentsPaymentIntentIdCancelMutationOptions<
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
