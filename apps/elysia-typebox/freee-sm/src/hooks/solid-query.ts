import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdvanceReceiptsKey() {
  return ['advance_receipts'] as const
}

export function getBusinessesKey() {
  return ['businesses'] as const
}

export function getCostBudgetsKey() {
  return ['cost_budgets'] as const
}

export function getDeliveriesKey() {
  return ['deliveries'] as const
}

export function getMasterKey() {
  return ['master'] as const
}

export function getOtherCostsKey() {
  return ['other_costs'] as const
}

export function getPeriodicSalesKey() {
  return ['periodic_sales'] as const
}

export function getProcurementsKey() {
  return ['procurements'] as const
}

export function getPurchaseOrdersKey() {
  return ['purchase_orders'] as const
}

export function getQuotationsKey() {
  return ['quotations'] as const
}

export function getSalesKey() {
  return ['sales'] as const
}

export function getSalesOrdersKey() {
  return ['sales_orders'] as const
}

export function getSalesSchedulesKey() {
  return ['sales_schedules'] as const
}

export function getBusinessesQueryKey(options: Parameters<typeof client.businesses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses', keyArgs] as const
}

export function getBusinessesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.get>>['error'], null>,
>(options: Parameters<typeof client.businesses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesQueryKey>
  >({
    queryKey: getBusinessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.businesses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBusinesses<
  TData = Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.businesses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBusinessesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBusinessesMutationKey() {
  return ['businesses', '/businesses', 'POST'] as const
}

export function getPostBusinessesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.businesses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.businesses.post>[0]
      options?: Parameters<typeof client.businesses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.businesses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.businesses.post>[0]
            options?: Parameters<typeof client.businesses.post>[1]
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
    const mutationDefaults = getPostBusinessesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBusinessesIdQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{id}', params, keyArgs] as const
}

export function getBusinessesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesIdQueryKey>
  >({
    queryKey: getBusinessesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBusinessesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.businesses>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.businesses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBusinessesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchBusinessesIdMutationKey() {
  return ['businesses', '/businesses/{id}', 'PATCH'] as const
}

export function getPatchBusinessesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBusinessesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.businesses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.businesses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['patch']>[1]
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
    const mutationDefaults = getPatchBusinessesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBusinessesIdCancellationMutationKey() {
  return ['businesses', '/businesses/{id}/cancellation', 'POST'] as const
}

export function getPostBusinessesIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinessesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.businesses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostBusinessesIdCancellationMutationOptions<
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

export function getPostBusinessesIdCloseMutationKey() {
  return ['businesses', '/businesses/{id}/close', 'POST'] as const
}

export function getPostBusinessesIdCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['close']['post']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesIdCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinessesIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.businesses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.businesses>['close']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['close']['post']>[1]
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
    const mutationDefaults = getPostBusinessesIdCloseMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBusinessesIdReopenMutationKey() {
  return ['businesses', '/businesses/{id}/reopen', 'POST'] as const
}

export function getPostBusinessesIdReopenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesIdReopenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).reopen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinessesIdReopen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.businesses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[1]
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
    const mutationDefaults = getPostBusinessesIdReopenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCostBudgetsQueryKey(options: Parameters<typeof client.cost_budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets', keyArgs] as const
}

export function getCostBudgetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.get>>['error'], null>,
>(options: Parameters<typeof client.cost_budgets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCostBudgetsQueryKey>
  >({
    queryKey: getCostBudgetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cost_budgets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCostBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCostBudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cost_budgets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCostBudgetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCostBudgetsMutationKey() {
  return ['cost_budgets', '/cost_budgets', 'POST'] as const
}

export function getPostCostBudgetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cost_budgets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cost_budgets.post>[0]
      options?: Parameters<typeof client.cost_budgets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCostBudgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cost_budgets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cost_budgets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cost_budgets.post>[0]
            options?: Parameters<typeof client.cost_budgets.post>[1]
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
    const mutationDefaults = getPostCostBudgetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCostBudgetsIdQueryKey(
  params: Parameters<typeof client.cost_budgets>[0],
  options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets/{id}', params, keyArgs] as const
}

export function getCostBudgetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cost_budgets>[0],
  options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCostBudgetsIdQueryKey>
  >({
    queryKey: getCostBudgetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cost_budgets(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCostBudgetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cost_budgets>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCostBudgetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCostBudgetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchCostBudgetsIdMutationKey() {
  return ['cost_budgets', '/cost_budgets/{id}', 'PATCH'] as const
}

export function getPatchCostBudgetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cost_budgets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCostBudgetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cost_budgets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCostBudgetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cost_budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[1]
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
    const mutationDefaults = getPatchCostBudgetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCostBudgetsIdCancellationMutationKey() {
  return ['cost_budgets', '/cost_budgets/{id}/cancellation', 'POST'] as const
}

export function getPostCostBudgetsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cost_budgets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCostBudgetsIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cost_budgets(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCostBudgetsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cost_budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostCostBudgetsIdCancellationMutationOptions<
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

export function getMasterBusinessPhasesQueryKey(
  options: Parameters<typeof client.master.business_phases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/business_phases', keyArgs] as const
}

export function getMasterBusinessPhasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.business_phases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.business_phases.get>>['error'], null>,
>(options: Parameters<typeof client.master.business_phases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.business_phases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterBusinessPhasesQueryKey>
  >({
    queryKey: getMasterBusinessPhasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.business_phases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterBusinessPhases<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.business_phases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.business_phases.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.business_phases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterBusinessPhasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.business_phases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterBusinessPhasesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterSalesProgressionsQueryKey(
  options: Parameters<typeof client.master.sales_progressions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/sales_progressions', keyArgs] as const
}

export function getMasterSalesProgressionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.sales_progressions.get>>['error'], null>,
>(options: Parameters<typeof client.master.sales_progressions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterSalesProgressionsQueryKey>
  >({
    queryKey: getMasterSalesProgressionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.sales_progressions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterSalesProgressions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.sales_progressions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterSalesProgressionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.sales_progressions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterSalesProgressionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterItemsQueryKey(options: Parameters<typeof client.master.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/items', keyArgs] as const
}

export function getMasterItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.items.get>>['error'], null>,
>(options: Parameters<typeof client.master.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterItemsQueryKey>
  >({
    queryKey: getMasterItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterItems<
  TData = Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.items.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMasterItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterDealLineTypesQueryKey(
  options: Parameters<typeof client.master.deal_line_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/deal_line_types', keyArgs] as const
}

export function getMasterDealLineTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.deal_line_types.get>>['error'], null>,
>(options: Parameters<typeof client.master.deal_line_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.deal_line_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDealLineTypesQueryKey>
  >({
    queryKey: getMasterDealLineTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.deal_line_types.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterDealLineTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.deal_line_types.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDealLineTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.deal_line_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterDealLineTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterEmployeesQueryKey(
  options: Parameters<typeof client.master.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/employees', keyArgs] as const
}

export function getMasterEmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.employees.get>>['error'], null>,
>(options: Parameters<typeof client.master.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterEmployeesQueryKey>
  >({
    queryKey: getMasterEmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.employees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.employees.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMasterEmployeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.employees.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterEmployeesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterMembersQueryKey(options: Parameters<typeof client.master.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/members', keyArgs] as const
}

export function getMasterMembersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.members.get>>['error'], null>,
>(options: Parameters<typeof client.master.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterMembersQueryKey>
  >({
    queryKey: getMasterMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterMembers<
  TData = Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.members.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMasterMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.members.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMasterMembersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterCustomFieldsBusinessDefinitionsQueryKey(
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/custom_fields/business/definitions', keyArgs] as const
}

export function getMasterCustomFieldsBusinessDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterCustomFieldsBusinessDefinitionsQueryKey>
  >({
    queryKey: getMasterCustomFieldsBusinessDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.custom_fields.business.definitions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterCustomFieldsBusinessDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterCustomFieldsBusinessDefinitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMasterCustomFieldsBusinessDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPurchaseOrdersQueryKey(
  options: Parameters<typeof client.purchase_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders', keyArgs] as const
}

export function getPurchaseOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(options: Parameters<typeof client.purchase_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersQueryKey>
  >({
    queryKey: getPurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.purchase_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPurchaseOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.purchase_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPurchaseOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPurchaseOrdersMutationKey() {
  return ['purchase_orders', '/purchase_orders', 'POST'] as const
}

export function getPostPurchaseOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.purchase_orders.post>[0]
      options?: Parameters<typeof client.purchase_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.purchase_orders.post>[0]
            options?: Parameters<typeof client.purchase_orders.post>[1]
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
    const mutationDefaults = getPostPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPurchaseOrdersIdQueryKey(
  params: Parameters<typeof client.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders/{id}', params, keyArgs] as const
}

export function getPurchaseOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersIdQueryKey>
  >({
    queryKey: getPurchaseOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .purchase_orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPurchaseOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPurchaseOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPurchaseOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchPurchaseOrdersIdMutationKey() {
  return ['purchase_orders', '/purchase_orders/{id}', 'PATCH'] as const
}

export function getPatchPurchaseOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.purchase_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPurchaseOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[1]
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
    const mutationDefaults = getPatchPurchaseOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPurchaseOrdersIdCancellationMutationKey() {
  return ['purchase_orders', '/purchase_orders/{id}/cancellation', 'POST'] as const
}

export function getPostPurchaseOrdersIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.purchase_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPurchaseOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.purchase_orders>['cancellation']['post']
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
    const mutationDefaults = getPostPurchaseOrdersIdCancellationMutationOptions<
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

export function getQuotationsQueryKey(options: Parameters<typeof client.quotations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations', keyArgs] as const
}

export function getQuotationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(options: Parameters<typeof client.quotations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotationsQueryKey>
  >({
    queryKey: getQuotationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuotations<
  TData = Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuotationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.quotations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuotationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotationsMutationKey() {
  return ['quotations', '/quotations', 'POST'] as const
}

export function getPostQuotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quotations.post>[0]
      options?: Parameters<typeof client.quotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quotations.post>[0]
            options?: Parameters<typeof client.quotations.post>[1]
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
    const mutationDefaults = getPostQuotationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuotationsIdQueryKey(
  params: Parameters<typeof client.quotations>[0],
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations/{id}', params, keyArgs] as const
}

export function getQuotationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotations>[0],
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotationsIdQueryKey>
  >({
    queryKey: getQuotationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQuotationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.quotations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuotationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchQuotationsIdMutationKey() {
  return ['quotations', '/quotations/{id}', 'PATCH'] as const
}

export function getPatchQuotationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchQuotationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchQuotationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['patch']>[1]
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
    const mutationDefaults = getPatchQuotationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotationsIdQuotationStatusMutationKey() {
  return ['quotations', '/quotations/{id}/quotation_status', 'PUT'] as const
}

export function getPutQuotationsIdQuotationStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotationsIdQuotationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).quotation_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotationsIdQuotationStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[1]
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
    const mutationDefaults = getPutQuotationsIdQuotationStatusMutationOptions<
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

export function getPostQuotationsIdCancellationMutationKey() {
  return ['quotations', '/quotations/{id}/cancellation', 'POST'] as const
}

export function getPostQuotationsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotationsIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuotationsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostQuotationsIdCancellationMutationOptions<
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

export function getSalesOrdersQueryKey(options: Parameters<typeof client.sales_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders', keyArgs] as const
}

export function getSalesOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.get>>['error'], null>,
>(options: Parameters<typeof client.sales_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesOrdersQueryKey>
  >({
    queryKey: getSalesOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSalesOrders<
  TData = Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSalesOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSalesOrdersMutationKey() {
  return ['sales_orders', '/sales_orders', 'POST'] as const
}

export function getPostSalesOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sales_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sales_orders.post>[0]
      options?: Parameters<typeof client.sales_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSalesOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sales_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sales_orders.post>[0]
            options?: Parameters<typeof client.sales_orders.post>[1]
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
    const mutationDefaults = getPostSalesOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSalesOrdersIdQueryKey(
  params: Parameters<typeof client.sales_orders>[0],
  options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders/{id}', params, keyArgs] as const
}

export function getSalesOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_orders>[0],
  options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSalesOrdersIdQueryKey>
  >({
    queryKey: getSalesOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales_orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSalesOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sales_orders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSalesOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchSalesOrdersIdMutationKey() {
  return ['sales_orders', '/sales_orders/{id}', 'PATCH'] as const
}

export function getPatchSalesOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sales_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSalesOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSalesOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales_orders>['patch']>[1]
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
    const mutationDefaults = getPatchSalesOrdersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSalesOrdersIdCancellationMutationKey() {
  return ['sales_orders', '/sales_orders/{id}/cancellation', 'POST'] as const
}

export function getPostSalesOrdersIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesOrdersIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_orders(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSalesOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostSalesOrdersIdCancellationMutationOptions<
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

export function getDeliveriesQueryKey(options: Parameters<typeof client.deliveries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries', keyArgs] as const
}

export function getDeliveriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.get>>['error'], null>,
>(options: Parameters<typeof client.deliveries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveriesQueryKey>
  >({
    queryKey: getDeliveriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deliveries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveries<
  TData = Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deliveries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliveriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeliveriesMutationKey() {
  return ['deliveries', '/deliveries', 'POST'] as const
}

export function getPostDeliveriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deliveries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deliveries.post>[0]
      options?: Parameters<typeof client.deliveries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeliveriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deliveries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deliveries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deliveries.post>[0]
            options?: Parameters<typeof client.deliveries.post>[1]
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
    const mutationDefaults = getPostDeliveriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeliveriesIdQueryKey(
  params: Parameters<typeof client.deliveries>[0],
  options: Parameters<ReturnType<typeof client.deliveries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries/{id}', params, keyArgs] as const
}

export function getDeliveriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deliveries>[0],
  options: Parameters<ReturnType<typeof client.deliveries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliveriesIdQueryKey>
  >({
    queryKey: getDeliveriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deliveries(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDeliveriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.deliveries>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliveriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.deliveries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliveriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchDeliveriesIdMutationKey() {
  return ['deliveries', '/deliveries/{id}', 'PATCH'] as const
}

export function getPatchDeliveriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deliveries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deliveries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.deliveries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDeliveriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deliveries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDeliveriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deliveries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.deliveries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['patch']>[1]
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
    const mutationDefaults = getPatchDeliveriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeliveriesIdCancellationMutationKey() {
  return ['deliveries', '/deliveries/{id}/cancellation', 'POST'] as const
}

export function getPostDeliveriesIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deliveries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeliveriesIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deliveries(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeliveriesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deliveries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostDeliveriesIdCancellationMutationOptions<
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

export function getPutDeliveriesIdDeliveryStatusMutationKey() {
  return ['deliveries', '/deliveries/{id}/delivery_status', 'PUT'] as const
}

export function getPutDeliveriesIdDeliveryStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deliveries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveriesIdDeliveryStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deliveries(params).delivery_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveriesIdDeliveryStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deliveries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[1]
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
    const mutationDefaults = getPutDeliveriesIdDeliveryStatusMutationOptions<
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

export function getPutDeliveriesIdAcceptanceStatusMutationKey() {
  return ['deliveries', '/deliveries/{id}/acceptance_status', 'PUT'] as const
}

export function getPutDeliveriesIdAcceptanceStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deliveries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliveriesIdAcceptanceStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deliveries(params).acceptance_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliveriesIdAcceptanceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deliveries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.deliveries>['acceptance_status']['put']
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
    const mutationDefaults = getPutDeliveriesIdAcceptanceStatusMutationOptions<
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

export function getSalesQueryKey(options: Parameters<typeof client.sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales', keyArgs] as const
}

export function getSalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.get>>['error'], null>,
>(options: Parameters<typeof client.sales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesQueryKey>
  >({
    queryKey: getSalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSales<
  TData = Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSalesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSalesMutationKey() {
  return ['sales', '/sales', 'POST'] as const
}

export function getPostSalesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sales.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sales.post>[0]
      options?: Parameters<typeof client.sales.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSales<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sales.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sales.post>[0]
            options?: Parameters<typeof client.sales.post>[1]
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
    const mutationDefaults = getPostSalesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSalesIdQueryKey(
  params: Parameters<typeof client.sales>[0],
  options: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales/{id}', params, keyArgs] as const
}

export function getSalesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesIdQueryKey>
  >({
    queryKey: getSalesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSalesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sales>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSalesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchSalesIdMutationKey() {
  return ['sales', '/sales/{id}', 'PATCH'] as const
}

export function getPatchSalesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sales>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSalesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSalesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['patch']>[1]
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
    const mutationDefaults = getPatchSalesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSalesIdCancellationMutationKey() {
  return ['sales', '/sales/{id}/cancellation', 'POST'] as const
}

export function getPostSalesIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostSalesIdCancellationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSalesIdCollectionStatusMutationKey() {
  return ['sales', '/sales/{id}/collection_status', 'PUT'] as const
}

export function getPutSalesIdCollectionStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSalesIdCollectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales(params).collection_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSalesIdCollectionStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[1]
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
    const mutationDefaults = getPutSalesIdCollectionStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeriodicSalesQueryKey(options: Parameters<typeof client.periodic_sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales', keyArgs] as const
}

export function getPeriodicSalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.get>>['error'], null>,
>(options: Parameters<typeof client.periodic_sales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeriodicSalesQueryKey>
  >({
    queryKey: getPeriodicSalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.periodic_sales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeriodicSales<
  TData = Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeriodicSalesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.periodic_sales.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPeriodicSalesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPeriodicSalesMutationKey() {
  return ['periodic_sales', '/periodic_sales', 'POST'] as const
}

export function getPostPeriodicSalesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.periodic_sales.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.periodic_sales.post>[0]
      options?: Parameters<typeof client.periodic_sales.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeriodicSalesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.periodic_sales.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeriodicSales<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.periodic_sales.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.periodic_sales.post>[0]
            options?: Parameters<typeof client.periodic_sales.post>[1]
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
    const mutationDefaults = getPostPeriodicSalesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeriodicSalesIdQueryKey(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}', params, keyArgs] as const
}

export function getPeriodicSalesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeriodicSalesIdQueryKey>
  >({
    queryKey: getPeriodicSalesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .periodic_sales(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeriodicSalesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.periodic_sales>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeriodicSalesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPeriodicSalesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchPeriodicSalesIdMutationKey() {
  return ['periodic_sales', '/periodic_sales/{id}', 'PATCH'] as const
}

export function getPatchPeriodicSalesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.periodic_sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPeriodicSalesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.periodic_sales(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPeriodicSalesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.periodic_sales>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[1]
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
    const mutationDefaults = getPatchPeriodicSalesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeriodicSalesIdSalesEntriesQueryKey(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}/sales_entries', params, keyArgs] as const
}

export function getPeriodicSalesIdSalesEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeriodicSalesIdSalesEntriesQueryKey>
  >({
    queryKey: getPeriodicSalesIdSalesEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .periodic_sales(params)
        .sales_entries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeriodicSalesIdSalesEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.periodic_sales>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeriodicSalesIdSalesEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPeriodicSalesIdSalesEntriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPeriodicSalesIdCancellationMutationKey() {
  return ['periodic_sales', '/periodic_sales/{id}/cancellation', 'POST'] as const
}

export function getPostPeriodicSalesIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.periodic_sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeriodicSalesIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.periodic_sales(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeriodicSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.periodic_sales>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.periodic_sales>['cancellation']['post']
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
    const mutationDefaults = getPostPeriodicSalesIdCancellationMutationOptions<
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

export function getSalesSchedulesQueryKey(
  options: Parameters<typeof client.sales_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules', keyArgs] as const
}

export function getSalesSchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_schedules.get>>['error'], null>,
>(options: Parameters<typeof client.sales_schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesSchedulesQueryKey>
  >({
    queryKey: getSalesSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales_schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSalesSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_schedules.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSalesSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSalesSchedulesIdQueryKey(
  params: Parameters<typeof client.sales_schedules>[0],
  options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules/{id}', params, keyArgs] as const
}

export function getSalesSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSalesSchedulesIdQueryKey>
  >({
    queryKey: getSalesSchedulesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales_schedules(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSalesSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sales_schedules>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSalesSchedulesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesSchedulesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSalesSchedulesIdMutationKey() {
  return ['sales_schedules', '/sales_schedules/{id}', 'DELETE'] as const
}

export function getDeleteSalesSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[0]
      options: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSalesSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[1]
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
    const mutationDefaults = getDeleteSalesSchedulesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSalesSchedulesIdMutationKey() {
  return ['sales_schedules', '/sales_schedules/{id}', 'PATCH'] as const
}

export function getPatchSalesSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSalesSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_schedules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[1]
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
    const mutationDefaults = getPatchSalesSchedulesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSalesSchedulesIdActualizationMutationKey() {
  return ['sales_schedules', '/sales_schedules/{id}/actualization', 'POST'] as const
}

export function getPostSalesSchedulesIdActualizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesSchedulesIdActualizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales_schedules(params).actualization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSalesSchedulesIdActualization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sales_schedules>['actualization']['post']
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
    const mutationDefaults = getPostSalesSchedulesIdActualizationMutationOptions<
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

export function getOtherCostsQueryKey(options: Parameters<typeof client.other_costs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs', keyArgs] as const
}

export function getOtherCostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.get>>['error'], null>,
>(options: Parameters<typeof client.other_costs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOtherCostsQueryKey>
  >({
    queryKey: getOtherCostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.other_costs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOtherCosts<
  TData = Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOtherCostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.other_costs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOtherCostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOtherCostsMutationKey() {
  return ['other_costs', '/other_costs', 'POST'] as const
}

export function getPostOtherCostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.other_costs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.other_costs.post>[0]
      options?: Parameters<typeof client.other_costs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtherCostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.other_costs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOtherCosts<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.other_costs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.other_costs.post>[0]
            options?: Parameters<typeof client.other_costs.post>[1]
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
    const mutationDefaults = getPostOtherCostsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOtherCostsIdQueryKey(
  params: Parameters<typeof client.other_costs>[0],
  options: Parameters<ReturnType<typeof client.other_costs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs/{id}', params, keyArgs] as const
}

export function getOtherCostsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options: Parameters<ReturnType<typeof client.other_costs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOtherCostsIdQueryKey>
  >({
    queryKey: getOtherCostsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .other_costs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOtherCostsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.other_costs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOtherCostsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.other_costs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOtherCostsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchOtherCostsIdMutationKey() {
  return ['other_costs', '/other_costs/{id}', 'PATCH'] as const
}

export function getPatchOtherCostsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.other_costs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.other_costs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.other_costs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOtherCostsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.other_costs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOtherCostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.other_costs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.other_costs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['patch']>[1]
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
    const mutationDefaults = getPatchOtherCostsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOtherCostsIdRestorationMutationKey() {
  return ['other_costs', '/other_costs/{id}/restoration', 'POST'] as const
}

export function getPostOtherCostsIdRestorationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.other_costs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtherCostsIdRestorationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.other_costs(params).restoration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOtherCostsIdRestoration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.other_costs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[1]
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
    const mutationDefaults = getPostOtherCostsIdRestorationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOtherCostsIdCancellationMutationKey() {
  return ['other_costs', '/other_costs/{id}/cancellation', 'POST'] as const
}

export function getPostOtherCostsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.other_costs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtherCostsIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.other_costs(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOtherCostsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.other_costs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostOtherCostsIdCancellationMutationOptions<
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

export function getProcurementsQueryKey(options: Parameters<typeof client.procurements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements', keyArgs] as const
}

export function getProcurementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.get>>['error'], null>,
>(options: Parameters<typeof client.procurements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProcurementsQueryKey>
  >({
    queryKey: getProcurementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.procurements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProcurements<
  TData = Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProcurementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.procurements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProcurementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostProcurementsMutationKey() {
  return ['procurements', '/procurements', 'POST'] as const
}

export function getPostProcurementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.procurements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.procurements.post>[0]
      options?: Parameters<typeof client.procurements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcurementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.procurements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcurements<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.procurements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.procurements.post>[0]
            options?: Parameters<typeof client.procurements.post>[1]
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
    const mutationDefaults = getPostProcurementsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProcurementsIdQueryKey(
  params: Parameters<typeof client.procurements>[0],
  options: Parameters<ReturnType<typeof client.procurements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements/{id}', params, keyArgs] as const
}

export function getProcurementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options: Parameters<ReturnType<typeof client.procurements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProcurementsIdQueryKey>
  >({
    queryKey: getProcurementsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .procurements(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProcurementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.procurements>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProcurementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.procurements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProcurementsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchProcurementsIdMutationKey() {
  return ['procurements', '/procurements/{id}', 'PATCH'] as const
}

export function getPatchProcurementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.procurements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.procurements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.procurements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProcurementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.procurements(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchProcurementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.procurements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.procurements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['patch']>[1]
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
    const mutationDefaults = getPatchProcurementsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProcurementsIdCancellationMutationKey() {
  return ['procurements', '/procurements/{id}/cancellation', 'POST'] as const
}

export function getPostProcurementsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.procurements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProcurementsIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.procurements(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProcurementsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.procurements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[1]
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
    const mutationDefaults = getPostProcurementsIdCancellationMutationOptions<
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

export function getPutProcurementsIdPaymentStatusMutationKey() {
  return ['procurements', '/procurements/{id}/payment_status', 'PUT'] as const
}

export function getPutProcurementsIdPaymentStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.procurements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProcurementsIdPaymentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.procurements(params).payment_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProcurementsIdPaymentStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.procurements>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[1]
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
    const mutationDefaults = getPutProcurementsIdPaymentStatusMutationOptions<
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

export function getAdvanceReceiptsQueryKey(
  options: Parameters<typeof client.advance_receipts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts', keyArgs] as const
}

export function getAdvanceReceiptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.get>>['error'], null>,
>(options: Parameters<typeof client.advance_receipts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdvanceReceiptsQueryKey>
  >({
    queryKey: getAdvanceReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advance_receipts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdvanceReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdvanceReceiptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advance_receipts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdvanceReceiptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdvanceReceiptsMutationKey() {
  return ['advance_receipts', '/advance_receipts', 'POST'] as const
}

export function getPostAdvanceReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.advance_receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.advance_receipts.post>[0]
      options?: Parameters<typeof client.advance_receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvanceReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advance_receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdvanceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.advance_receipts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.advance_receipts.post>[0]
            options?: Parameters<typeof client.advance_receipts.post>[1]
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
    const mutationDefaults = getPostAdvanceReceiptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdvanceReceiptsIdQueryKey(
  params: Parameters<typeof client.advance_receipts>[0],
  options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts/{id}', params, keyArgs] as const
}

export function getAdvanceReceiptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvanceReceiptsIdQueryKey>
  >({
    queryKey: getAdvanceReceiptsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .advance_receipts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdvanceReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdvanceReceiptsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdvanceReceiptsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchAdvanceReceiptsIdMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}', 'PATCH'] as const
}

export function getPatchAdvanceReceiptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advance_receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdvanceReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advance_receipts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdvanceReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[1]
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
    const mutationDefaults = getPatchAdvanceReceiptsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdvanceReceiptsIdCancellationMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/cancellation', 'POST'] as const
}

export function getPostAdvanceReceiptsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advance_receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvanceReceiptsIdCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advance_receipts(params).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdvanceReceiptsIdCancellation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['cancellation']['post']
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
    const mutationDefaults = getPostAdvanceReceiptsIdCancellationMutationOptions<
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

export function getPostAdvanceReceiptsIdReductionMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/reduction', 'POST'] as const
}

export function getPostAdvanceReceiptsIdReductionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advance_receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[0]
      options?: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvanceReceiptsIdReductionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advance_receipts(params).reduction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdvanceReceiptsIdReduction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[0]
            options?: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[1]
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
    const mutationDefaults = getPostAdvanceReceiptsIdReductionMutationOptions<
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

export function getPostAdvanceReceiptsIdPeriodicReductionMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/periodic_reduction', 'POST'] as const
}

export function getPostAdvanceReceiptsIdPeriodicReductionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advance_receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvanceReceiptsIdPeriodicReductionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .advance_receipts(params)
        .periodic_reduction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdvanceReceiptsIdPeriodicReduction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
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
    const mutationDefaults = getPostAdvanceReceiptsIdPeriodicReductionMutationOptions<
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

export function getPutAdvanceReceiptsIdCollectionStatusMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/collection_status', 'PUT'] as const
}

export function getPutAdvanceReceiptsIdCollectionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advance_receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advance_receipts>['collection_status']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.advance_receipts>['collection_status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdvanceReceiptsIdCollectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .advance_receipts(params)
        .collection_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdvanceReceiptsIdCollectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.advance_receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.advance_receipts>['collection_status']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['collection_status']['put']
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
    const mutationDefaults = getPutAdvanceReceiptsIdCollectionStatusMutationOptions<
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
