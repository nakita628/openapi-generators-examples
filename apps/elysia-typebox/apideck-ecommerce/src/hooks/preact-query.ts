import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useEcommerceCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.customers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcommerceCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEcommerceCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.customers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcommerceCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useEcommerceCustomersId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceCustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEcommerceCustomersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceCustomersId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceCustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEcommerceCustomersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useEcommerceOrders<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcommerceOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEcommerceOrders<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcommerceOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useEcommerceOrdersId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcommerceOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEcommerceOrdersId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcommerceOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useEcommerceProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcommerceProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEcommerceProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcommerceProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useEcommerceProductsId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEcommerceProductsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceProductsId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEcommerceProductsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useEcommerceStore<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.store.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.store.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcommerceStoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEcommerceStore<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.store.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.store.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcommerceStoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
