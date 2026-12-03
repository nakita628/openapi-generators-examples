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

export function getApiAnalyzePricingQueryKey(
  options?: Parameters<typeof client.api.analyze.pricing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/analyze/pricing', keyArgs] as const
}

export function getApiAnalyzePricingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analyze.pricing.get>>['error'], null>,
>(options?: Parameters<typeof client.api.analyze.pricing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.analyze.pricing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAnalyzePricingQueryKey>
  >({
    queryKey: getApiAnalyzePricingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.analyze.pricing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAnalyzePricing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analyze.pricing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAnalyzePricingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analyze.pricing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAnalyzePricingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAnalyzePricing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analyze.pricing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAnalyzePricingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analyze.pricing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAnalyzePricingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getPostApiLoginMutationKey() {
  return ['api', '/api/login', 'POST'] as const
}

export function getPostApiLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.login.post>[0]
      options?: Parameters<typeof client.api.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.login.post>[0]
          options?: Parameters<typeof client.api.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLogoutMutationKey() {
  return ['api', '/api/logout', 'POST'] as const
}

export function getPostApiLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.logout.post>[0]
      options?: Parameters<typeof client.api.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.logout.post>[0]
          options?: Parameters<typeof client.api.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function getDeleteApiOrders1137MutationKey() {
  return ['api', '/api/orders/1137', 'DELETE'] as const
}

export function getDeleteApiOrders1137MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.orders)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.orders)['1137']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.orders)['1137']['delete']>[0]
      options?: Parameters<(typeof client.api.orders)['1137']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrders1137MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders['1137'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiOrders1137<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.orders)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.orders)['1137']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.orders)['1137']['delete']>[0]
          options?: Parameters<(typeof client.api.orders)['1137']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiOrders1137MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProductsQueryKey(options?: Parameters<typeof client.api.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/products', keyArgs] as const
}

export function getApiProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.products.get>>['error'], null>,
>(options?: Parameters<typeof client.api.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProductsQueryKey>
  >({
    queryKey: getApiProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProducts<
  TData = Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProducts<
  TData = Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiProducts1137MutationKey() {
  return ['api', '/api/products/1137', 'DELETE'] as const
}

export function getDeleteApiProducts1137MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.products)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.products)['1137']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.products)['1137']['delete']>[0]
      options?: Parameters<(typeof client.api.products)['1137']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiProducts1137MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.products['1137'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiProducts1137<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.products)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.products)['1137']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.products)['1137']['delete']>[0]
          options?: Parameters<(typeof client.api.products)['1137']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiProducts1137MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiRegisterMutationKey() {
  return ['api', '/api/register', 'POST'] as const
}

export function getPostApiRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.register.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.register.post>[0]
      options?: Parameters<typeof client.api.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.register.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.register.post>[0]
          options?: Parameters<typeof client.api.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiRegisterWoocommerceMutationKey() {
  return ['api', '/api/register_woocommerce', 'POST'] as const
}

export function getPostApiRegisterWoocommerceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register_woocommerce.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.register_woocommerce.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.register_woocommerce.post>[0]
      options?: Parameters<typeof client.api.register_woocommerce.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRegisterWoocommerceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.register_woocommerce.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRegisterWoocommerce<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register_woocommerce.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.register_woocommerce.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.register_woocommerce.post>[0]
          options?: Parameters<typeof client.api.register_woocommerce.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRegisterWoocommerceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRuleQueryKey(options?: Parameters<typeof client.api.rule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rule', keyArgs] as const
}

export function getApiRuleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rule.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRuleQueryKey>
  >({
    queryKey: getApiRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRule<
  TData = Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRule<
  TData = Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRuleRuleData1QueryKey(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rule/ruleData/1', keyArgs] as const
}

export function getApiRuleRuleData1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRuleRuleData1QueryKey>
  >({
    queryKey: getApiRuleRuleData1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rule.ruleData['1'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRuleRuleData1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleRuleData1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRuleRuleData1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRuleRuleData1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleRuleData1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRuleRuleData1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRuleRuleData1LatestQueryKey(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rule/ruleData/1/latest', keyArgs] as const
}

export function getApiRuleRuleData1LatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRuleRuleData1LatestQueryKey>
  >({
    queryKey: getApiRuleRuleData1LatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rule.ruleData['1'].latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRuleRuleData1Latest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleRuleData1LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRuleRuleData1LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRuleRuleData1Latest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleRuleData1LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRuleRuleData1LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSeoRankingLatestQueryKey(
  options?: Parameters<typeof client.api.seo.ranking.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/seo/ranking/latest', keyArgs] as const
}

export function getApiSeoRankingLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.api.seo.ranking.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSeoRankingLatestQueryKey>
  >({
    queryKey: getApiSeoRankingLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.seo.ranking.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSeoRankingLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSeoRankingLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.seo.ranking.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSeoRankingLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSeoRankingLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSeoRankingLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.seo.ranking.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSeoRankingLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
