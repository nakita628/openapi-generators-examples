import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getEcommerceCustomersQueryOptions(
  options: Parameters<typeof client.ecommerce.customers.get>[0],
) {
  return {
    queryKey: getEcommerceCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.customers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.customers.get({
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

export function getEcommerceCustomersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.customers>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/customers/{id}', toValue(params), keyArgs] as const
}

export function getEcommerceCustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.customers>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcommerceCustomersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceCustomersIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEcommerceCustomersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getEcommerceOrdersQueryOptions(
  options: Parameters<typeof client.ecommerce.orders.get>[0],
) {
  return {
    queryKey: getEcommerceOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceOrders<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ecommerce.orders.get>>, { error: null }>['data'],
          ReturnType<typeof getEcommerceOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.orders.get({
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

export function getEcommerceOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.orders>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/orders/{id}', toValue(params), keyArgs] as const
}

export function getEcommerceOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.orders>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcommerceOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ecommerce.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcommerceOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcommerceProductsQueryKey(
  options: Parameters<typeof client.ecommerce.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/products', keyArgs] as const
}

export function getEcommerceProductsQueryOptions(
  options: Parameters<typeof client.ecommerce.products.get>[0],
) {
  return {
    queryKey: getEcommerceProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.products.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.products.get({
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

export function getEcommerceProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.products>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/products/{id}', toValue(params), keyArgs] as const
}

export function getEcommerceProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.products>[0]>,
  options: Parameters<ReturnType<typeof client.ecommerce.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcommerceProductsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce
        .products(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.products>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecommerce.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceProductsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEcommerceProductsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getEcommerceStoreQueryOptions(
  options: Parameters<typeof client.ecommerce.store.get>[0],
) {
  return {
    queryKey: getEcommerceStoreQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.store.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceStore<
  TData = Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.store.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ecommerce.store.get>>, { error: null }>['data'],
          ReturnType<typeof getEcommerceStoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ecommerce.store.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceStoreQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.store.get({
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
