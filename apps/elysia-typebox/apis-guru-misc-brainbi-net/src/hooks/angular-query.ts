import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectApiAnalyzePricing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.analyze.pricing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.analyze.pricing.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyzePricingQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectApiCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.customers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectApiOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.orders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDeleteApiOrders1137<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.orders)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiOrders1137MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectApiProducts<
  TData = Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.products.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProductsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDeleteApiProducts1137<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.products)['1137']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiProducts1137MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiRegisterWoocommerce<
  TError = Exclude<Awaited<ReturnType<typeof client.api.register_woocommerce.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRegisterWoocommerceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectApiRule<
  TData = Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rule.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rule.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRuleQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectApiRuleRuleData1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRuleRuleData1QueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectApiRuleRuleData1Latest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.rule.ruleData)['1']['latest']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRuleRuleData1LatestQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectApiSeoRankingLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.seo.ranking.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSeoRankingLatestQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
