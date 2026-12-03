import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEcommerceKey() {
  return ['ecommerce'] as const
}

export function getEcommerceCustomersQueryKey(
  options: Parameters<typeof client.ecommerce.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/customers', keyArgs] as const
}

export function getEcommerceCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.customers.get>>['error'], null>,
>(options: Parameters<typeof client.ecommerce.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerce.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceCustomersQueryKey>
  >({
    queryKey: getEcommerceCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.customers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.customers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.customers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcommerceCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEcommerceCustomersIdQueryKey(
  params: Parameters<typeof client.ecommerce.customers>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/customers/{id}', params, keyArgs] as const
}

export function getEcommerceCustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.customers>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceCustomersIdQueryKey>
  >({
    queryKey: getEcommerceCustomersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce
        .customers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecommerce.customers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceCustomersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEcommerceCustomersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEcommerceOrdersQueryKey(
  options: Parameters<typeof client.ecommerce.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/orders', keyArgs] as const
}

export function getEcommerceOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.orders.get>>['error'], null>,
>(options: Parameters<typeof client.ecommerce.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceOrdersQueryKey>
  >({
    queryKey: getEcommerceOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceOrders<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.orders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcommerceOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEcommerceOrdersIdQueryKey(
  params: Parameters<typeof client.ecommerce.orders>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/orders/{id}', params, keyArgs] as const
}

export function getEcommerceOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.orders>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceOrdersIdQueryKey>
  >({
    queryKey: getEcommerceOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce
        .orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecommerce.orders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcommerceOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEcommerceProductsQueryKey(
  options: Parameters<typeof client.ecommerce.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/products', keyArgs] as const
}

export function getEcommerceProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.products.get>>['error'], null>,
>(options: Parameters<typeof client.ecommerce.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerce.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceProductsQueryKey>
  >({
    queryKey: getEcommerceProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.products.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcommerceProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEcommerceProductsIdQueryKey(
  params: Parameters<typeof client.ecommerce.products>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/products/{id}', params, keyArgs] as const
}

export function getEcommerceProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.products>[0],
  options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceProductsIdQueryKey>
  >({
    queryKey: getEcommerceProductsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce
        .products(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecommerce.products>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceProductsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEcommerceProductsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEcommerceStoreQueryKey(
  options: Parameters<typeof client.ecommerce.store.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/store', keyArgs] as const
}

export function getEcommerceStoreQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.store.get>>['error'], null>,
>(options: Parameters<typeof client.ecommerce.store.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceStoreQueryKey>
  >({
    queryKey: getEcommerceStoreQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.store.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEcommerceStore<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.store.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEcommerceStoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.store.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcommerceStoreQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
