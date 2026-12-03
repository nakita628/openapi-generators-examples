import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getApiAnalyzePricingQueryOptions(
  options?: Parameters<typeof client.api.analyze.pricing.get>[0],
) {
  return {
    queryKey: getApiAnalyzePricingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.analyze.pricing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAnalyzePricingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.analyze.pricing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAnalyzePricingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.analyze.pricing.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.login.post>[0]
            options?: Parameters<typeof client.api.login.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.logout.post>[0]
            options?: Parameters<typeof client.api.logout.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiProductsQueryOptions(
  options?: Parameters<typeof client.api.products.get>[0],
) {
  return {
    queryKey: getApiProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProducts<
  TData = Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.products.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.register.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.register.post>[0]
            options?: Parameters<typeof client.api.register.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiRuleQueryOptions(options?: Parameters<typeof client.api.rule.get>[0]) {
  return {
    queryKey: getApiRuleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRule<
  TData = Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
          ReturnType<typeof getApiRuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRuleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rule.get({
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

export function getApiRuleRuleData1QueryKey(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rule/ruleData/1', keyArgs] as const
}

export function getApiRuleRuleData1QueryOptions(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0],
) {
  return {
    queryKey: getApiRuleRuleData1QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rule.ruleData['1'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRuleRuleData1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRuleRuleData1QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rule.ruleData['1'].get({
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

export function getApiRuleRuleData1LatestQueryKey(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rule/ruleData/1/latest', keyArgs] as const
}

export function getApiRuleRuleData1LatestQueryOptions(
  options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0],
) {
  return {
    queryKey: getApiRuleRuleData1LatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rule.ruleData['1'].latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRuleRuleData1LatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.rule.ruleData)['1']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRuleRuleData1LatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rule.ruleData['1'].latest.get({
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

export function getApiSeoRankingLatestQueryKey(
  options?: Parameters<typeof client.api.seo.ranking.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/seo/ranking/latest', keyArgs] as const
}

export function getApiSeoRankingLatestQueryOptions(
  options?: Parameters<typeof client.api.seo.ranking.latest.get>[0],
) {
  return {
    queryKey: getApiSeoRankingLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.seo.ranking.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSeoRankingLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.seo.ranking.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSeoRankingLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.seo.ranking.latest.get({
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
