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

export function getBusinessesQueryOptions(options: Parameters<typeof client.businesses.get>[0]) {
  return {
    queryKey: getBusinessesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.businesses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBusinesses<
  TData = Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
          ReturnType<typeof getBusinessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.businesses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.businesses.get({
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

export function usePostBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.businesses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.businesses.post>[0]
            options?: Parameters<typeof client.businesses.post>[1]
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
  const mutationDefaults = getPostBusinessesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<ReturnType<typeof client.businesses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{id}', toValue(params), keyArgs] as const
}

export function getBusinessesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<ReturnType<typeof client.businesses>['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.businesses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBusinessesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessesIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getPostBusinessesIdCloseMutationKey() {
  return ['businesses', '/businesses/{id}/close', 'POST'] as const
}

export function getPostBusinessesIdCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessesIdCloseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).reopen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesIdReopen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessesIdReopenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCostBudgetsQueryKey(options: Parameters<typeof client.cost_budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets', keyArgs] as const
}

export function getCostBudgetsQueryOptions(options: Parameters<typeof client.cost_budgets.get>[0]) {
  return {
    queryKey: getCostBudgetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cost_budgets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCostBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
          ReturnType<typeof getCostBudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cost_budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCostBudgetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cost_budgets.get({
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

export function usePostCostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cost_budgets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cost_budgets.post>[0]
            options?: Parameters<typeof client.cost_budgets.post>[1]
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
  const mutationDefaults = getPostCostBudgetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCostBudgetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>,
  options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets/{id}', toValue(params), keyArgs] as const
}

export function getCostBudgetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>,
  options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0],
) {
  return {
    queryKey: computed(() => getCostBudgetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cost_budgets(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCostBudgetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCostBudgetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCostBudgetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cost_budgets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>) {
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
      const { data, error } = await client.cost_budgets(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCostBudgetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCostBudgetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>) {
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
      const { data, error } = await client
        .cost_budgets(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCostBudgetsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cost_budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCostBudgetsIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getMasterBusinessPhasesQueryKey(
  options: Parameters<typeof client.master.business_phases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/business_phases', keyArgs] as const
}

export function getMasterBusinessPhasesQueryOptions(
  options: Parameters<typeof client.master.business_phases.get>[0],
) {
  return {
    queryKey: getMasterBusinessPhasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.business_phases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterBusinessPhases<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.business_phases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.business_phases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.business_phases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.master.business_phases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterBusinessPhasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.business_phases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterBusinessPhasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.business_phases.get({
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

export function getMasterSalesProgressionsQueryKey(
  options: Parameters<typeof client.master.sales_progressions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/sales_progressions', keyArgs] as const
}

export function getMasterSalesProgressionsQueryOptions(
  options: Parameters<typeof client.master.sales_progressions.get>[0],
) {
  return {
    queryKey: getMasterSalesProgressionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.sales_progressions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterSalesProgressions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.sales_progressions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterSalesProgressionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.sales_progressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterSalesProgressionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.sales_progressions.get({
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

export function getMasterItemsQueryKey(options: Parameters<typeof client.master.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/items', keyArgs] as const
}

export function getMasterItemsQueryOptions(options: Parameters<typeof client.master.items.get>[0]) {
  return {
    queryKey: getMasterItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterItems<
  TData = Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
          ReturnType<typeof getMasterItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.items.get({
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

export function getMasterDealLineTypesQueryKey(
  options: Parameters<typeof client.master.deal_line_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/deal_line_types', keyArgs] as const
}

export function getMasterDealLineTypesQueryOptions(
  options: Parameters<typeof client.master.deal_line_types.get>[0],
) {
  return {
    queryKey: getMasterDealLineTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.deal_line_types.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterDealLineTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.deal_line_types.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDealLineTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.deal_line_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDealLineTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.deal_line_types.get({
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

export function getMasterEmployeesQueryKey(
  options: Parameters<typeof client.master.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/employees', keyArgs] as const
}

export function getMasterEmployeesQueryOptions(
  options: Parameters<typeof client.master.employees.get>[0],
) {
  return {
    queryKey: getMasterEmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.employees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.employees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
          ReturnType<typeof getMasterEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterEmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.employees.get({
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

export function getMasterMembersQueryKey(options: Parameters<typeof client.master.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/members', keyArgs] as const
}

export function getMasterMembersQueryOptions(
  options: Parameters<typeof client.master.members.get>[0],
) {
  return {
    queryKey: getMasterMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterMembers<
  TData = Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
          ReturnType<typeof getMasterMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.members.get({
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

export function getMasterCustomFieldsBusinessDefinitionsQueryKey(
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/custom_fields/business/definitions', keyArgs] as const
}

export function getMasterCustomFieldsBusinessDefinitionsQueryOptions(
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0],
) {
  return {
    queryKey: getMasterCustomFieldsBusinessDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.master.custom_fields.business.definitions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterCustomFieldsBusinessDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterCustomFieldsBusinessDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterCustomFieldsBusinessDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.master.custom_fields.business.definitions.get({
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

export function getPurchaseOrdersQueryKey(
  options: Parameters<typeof client.purchase_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders', keyArgs] as const
}

export function getPurchaseOrdersQueryOptions(
  options: Parameters<typeof client.purchase_orders.get>[0],
) {
  return {
    queryKey: getPurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.purchase_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getPurchaseOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.purchase_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPurchaseOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.purchase_orders.get({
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

export function usePostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.purchase_orders.post>[0]
            options?: Parameters<typeof client.purchase_orders.post>[1]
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
  const mutationDefaults = getPostPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPurchaseOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders/{id}', toValue(params), keyArgs] as const
}

export function getPurchaseOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getPurchaseOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .purchase_orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePurchaseOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPurchaseOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPurchaseOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .purchase_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>) {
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
      const { data, error } = await client.purchase_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPurchaseOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>) {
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
      const { data, error } = await client
        .purchase_orders(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPurchaseOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.purchase_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPurchaseOrdersIdCancellationMutationOptions<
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

export function getQuotationsQueryKey(options: Parameters<typeof client.quotations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations', keyArgs] as const
}

export function getQuotationsQueryOptions(options: Parameters<typeof client.quotations.get>[0]) {
  return {
    queryKey: getQuotationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quotations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuotations<
  TData = Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
          ReturnType<typeof getQuotationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.quotations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuotationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quotations.get({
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

export function usePostQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quotations.post>[0]
            options?: Parameters<typeof client.quotations.post>[1]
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
  const mutationDefaults = getPostQuotationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuotationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations/{id}', toValue(params), keyArgs] as const
}

export function getQuotationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQuotationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.quotations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>) {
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
      const { data, error } = await client.quotations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchQuotationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchQuotationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>) {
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
      const { data, error } = await client
        .quotations(toValue(params))
        .quotation_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuotationsIdQuotationStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuotationsIdQuotationStatusMutationOptions<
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

export function getPostQuotationsIdCancellationMutationKey() {
  return ['quotations', '/quotations/{id}/cancellation', 'POST'] as const
}

export function getPostQuotationsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>) {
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
      const { data, error } = await client
        .quotations(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotationsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotationsIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getSalesOrdersQueryKey(options: Parameters<typeof client.sales_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders', keyArgs] as const
}

export function getSalesOrdersQueryOptions(options: Parameters<typeof client.sales_orders.get>[0]) {
  return {
    queryKey: getSalesOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesOrders<
  TData = Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales_orders.get({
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

export function usePostSalesOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sales_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sales_orders.post>[0]
            options?: Parameters<typeof client.sales_orders.post>[1]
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
  const mutationDefaults = getPostSalesOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSalesOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>,
  options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders/{id}', toValue(params), keyArgs] as const
}

export function getSalesOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>,
  options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getSalesOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sales_orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSalesOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalesOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSalesOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sales_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>) {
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
      const { data, error } = await client.sales_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSalesOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSalesOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>) {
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
      const { data, error } = await client
        .sales_orders(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSalesOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSalesOrdersIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getDeliveriesQueryKey(options: Parameters<typeof client.deliveries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries', keyArgs] as const
}

export function getDeliveriesQueryOptions(options: Parameters<typeof client.deliveries.get>[0]) {
  return {
    queryKey: getDeliveriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deliveries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeliveries<
  TData = Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
          ReturnType<typeof getDeliveriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deliveries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeliveriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deliveries.get({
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

export function usePostDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deliveries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deliveries.post>[0]
            options?: Parameters<typeof client.deliveries.post>[1]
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
  const mutationDefaults = getPostDeliveriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeliveriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options: Parameters<ReturnType<typeof client.deliveries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries/{id}', toValue(params), keyArgs] as const
}

export function getDeliveriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options: Parameters<ReturnType<typeof client.deliveries>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeliveriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .deliveries(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeliveriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeliveriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.deliveries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeliveriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .deliveries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>) {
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
      const { data, error } = await client.deliveries(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeliveriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDeliveriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>) {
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
      const { data, error } = await client
        .deliveries(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeliveriesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeliveriesIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getPutDeliveriesIdDeliveryStatusMutationKey() {
  return ['deliveries', '/deliveries/{id}/delivery_status', 'PUT'] as const
}

export function getPutDeliveriesIdDeliveryStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>) {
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
      const { data, error } = await client
        .deliveries(toValue(params))
        .delivery_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeliveriesIdDeliveryStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDeliveriesIdDeliveryStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPutDeliveriesIdAcceptanceStatusMutationKey() {
  return ['deliveries', '/deliveries/{id}/acceptance_status', 'PUT'] as const
}

export function getPutDeliveriesIdAcceptanceStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>) {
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
      const { data, error } = await client
        .deliveries(toValue(params))
        .acceptance_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeliveriesIdAcceptanceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deliveries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDeliveriesIdAcceptanceStatusMutationOptions<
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

export function getSalesQueryKey(options: Parameters<typeof client.sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales', keyArgs] as const
}

export function getSalesQueryOptions(options: Parameters<typeof client.sales.get>[0]) {
  return {
    queryKey: getSalesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSales<
  TData = Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales.get({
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

export function usePostSales<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sales.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sales.post>[0]
            options?: Parameters<typeof client.sales.post>[1]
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
  const mutationDefaults = getPostSalesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSalesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales/{id}', toValue(params), keyArgs] as const
}

export function getSalesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  return {
    queryKey: computed(() => getSalesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sales(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSalesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSalesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sales(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSalesIdMutationKey() {
  return ['sales', '/sales/{id}', 'PATCH'] as const
}

export function getPatchSalesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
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
      const { data, error } = await client.sales(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSalesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSalesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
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
      const { data, error } = await client.sales(toValue(params)).cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSalesIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getPutSalesIdCollectionStatusMutationKey() {
  return ['sales', '/sales/{id}/collection_status', 'PUT'] as const
}

export function getPutSalesIdCollectionStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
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
      const { data, error } = await client
        .sales(toValue(params))
        .collection_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSalesIdCollectionStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSalesIdCollectionStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPeriodicSalesQueryKey(options: Parameters<typeof client.periodic_sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales', keyArgs] as const
}

export function getPeriodicSalesQueryOptions(
  options: Parameters<typeof client.periodic_sales.get>[0],
) {
  return {
    queryKey: getPeriodicSalesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.periodic_sales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeriodicSales<
  TData = Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
          ReturnType<typeof getPeriodicSalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.periodic_sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeriodicSalesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.periodic_sales.get({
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

export function usePostPeriodicSales<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.periodic_sales.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.periodic_sales.post>[0]
            options?: Parameters<typeof client.periodic_sales.post>[1]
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
  const mutationDefaults = getPostPeriodicSalesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeriodicSalesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}', toValue(params), keyArgs] as const
}

export function getPeriodicSalesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeriodicSalesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .periodic_sales(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeriodicSalesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeriodicSalesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeriodicSalesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .periodic_sales(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>) {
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
      const { data, error } = await client.periodic_sales(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPeriodicSalesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPeriodicSalesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeriodicSalesIdSalesEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}/sales_entries', toValue(params), keyArgs] as const
}

export function getPeriodicSalesIdSalesEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeriodicSalesIdSalesEntriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .periodic_sales(toValue(params))
        .sales_entries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeriodicSalesIdSalesEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeriodicSalesIdSalesEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeriodicSalesIdSalesEntriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .periodic_sales(toValue(params))
          .sales_entries.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>) {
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
      const { data, error } = await client
        .periodic_sales(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPeriodicSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.periodic_sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPeriodicSalesIdCancellationMutationOptions<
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

export function getSalesSchedulesQueryKey(
  options: Parameters<typeof client.sales_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules', keyArgs] as const
}

export function getSalesSchedulesQueryOptions(
  options: Parameters<typeof client.sales_schedules.get>[0],
) {
  return {
    queryKey: getSalesSchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales_schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesSchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales_schedules.get({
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

export function getSalesSchedulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules/{id}', toValue(params), keyArgs] as const
}

export function getSalesSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getSalesSchedulesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sales_schedules(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSalesSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalesSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSalesSchedulesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sales_schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>) {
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
      const { data, error } = await client.sales_schedules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSalesSchedulesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>) {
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
      const { data, error } = await client.sales_schedules(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSalesSchedulesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>) {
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
      const { data, error } = await client
        .sales_schedules(toValue(params))
        .actualization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSalesSchedulesIdActualization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSalesSchedulesIdActualizationMutationOptions<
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

export function getOtherCostsQueryKey(options: Parameters<typeof client.other_costs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs', keyArgs] as const
}

export function getOtherCostsQueryOptions(options: Parameters<typeof client.other_costs.get>[0]) {
  return {
    queryKey: getOtherCostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.other_costs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOtherCosts<
  TData = Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
          ReturnType<typeof getOtherCostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.other_costs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOtherCostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.other_costs.get({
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

export function usePostOtherCosts<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.other_costs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.other_costs.post>[0]
            options?: Parameters<typeof client.other_costs.post>[1]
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
  const mutationDefaults = getPostOtherCostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOtherCostsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options: Parameters<ReturnType<typeof client.other_costs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs/{id}', toValue(params), keyArgs] as const
}

export function getOtherCostsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options: Parameters<ReturnType<typeof client.other_costs>['get']>[0],
) {
  return {
    queryKey: computed(() => getOtherCostsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .other_costs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOtherCostsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOtherCostsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.other_costs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOtherCostsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .other_costs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>) {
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
      const { data, error } = await client.other_costs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOtherCostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOtherCostsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>) {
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
      const { data, error } = await client
        .other_costs(toValue(params))
        .restoration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOtherCostsIdRestoration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOtherCostsIdRestorationMutationOptions<TError, TOnMutateResult>(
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

export function getPostOtherCostsIdCancellationMutationKey() {
  return ['other_costs', '/other_costs/{id}/cancellation', 'POST'] as const
}

export function getPostOtherCostsIdCancellationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>) {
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
      const { data, error } = await client
        .other_costs(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOtherCostsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.other_costs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOtherCostsIdCancellationMutationOptions<TError, TOnMutateResult>(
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

export function getProcurementsQueryKey(options: Parameters<typeof client.procurements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements', keyArgs] as const
}

export function getProcurementsQueryOptions(
  options: Parameters<typeof client.procurements.get>[0],
) {
  return {
    queryKey: getProcurementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.procurements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProcurements<
  TData = Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
          ReturnType<typeof getProcurementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.procurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProcurementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.procurements.get({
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

export function usePostProcurements<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.procurements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.procurements.post>[0]
            options?: Parameters<typeof client.procurements.post>[1]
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
  const mutationDefaults = getPostProcurementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProcurementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options: Parameters<ReturnType<typeof client.procurements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements/{id}', toValue(params), keyArgs] as const
}

export function getProcurementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options: Parameters<ReturnType<typeof client.procurements>['get']>[0],
) {
  return {
    queryKey: computed(() => getProcurementsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .procurements(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProcurementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProcurementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.procurements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProcurementsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .procurements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>) {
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
      const { data, error } = await client.procurements(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProcurementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProcurementsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>) {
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
      const { data, error } = await client
        .procurements(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProcurementsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProcurementsIdCancellationMutationOptions<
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

export function getPutProcurementsIdPaymentStatusMutationKey() {
  return ['procurements', '/procurements/{id}/payment_status', 'PUT'] as const
}

export function getPutProcurementsIdPaymentStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>) {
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
      const { data, error } = await client
        .procurements(toValue(params))
        .payment_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProcurementsIdPaymentStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.procurements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProcurementsIdPaymentStatusMutationOptions<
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

export function getAdvanceReceiptsQueryKey(
  options: Parameters<typeof client.advance_receipts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts', keyArgs] as const
}

export function getAdvanceReceiptsQueryOptions(
  options: Parameters<typeof client.advance_receipts.get>[0],
) {
  return {
    queryKey: getAdvanceReceiptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.advance_receipts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdvanceReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getAdvanceReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advance_receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdvanceReceiptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.advance_receipts.get({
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

export function usePostAdvanceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvanceReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdvanceReceiptsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts/{id}', toValue(params), keyArgs] as const
}

export function getAdvanceReceiptsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdvanceReceiptsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .advance_receipts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdvanceReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdvanceReceiptsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdvanceReceiptsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .advance_receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>) {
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
      const { data, error } = await client.advance_receipts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdvanceReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdvanceReceiptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>) {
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
      const { data, error } = await client
        .advance_receipts(toValue(params))
        .cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvanceReceiptsIdCancellation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvanceReceiptsIdCancellationMutationOptions<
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

export function getPostAdvanceReceiptsIdReductionMutationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/reduction', 'POST'] as const
}

export function getPostAdvanceReceiptsIdReductionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>) {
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
      const { data, error } = await client
        .advance_receipts(toValue(params))
        .reduction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvanceReceiptsIdReduction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvanceReceiptsIdReductionMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>) {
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
        .advance_receipts(toValue(params))
        .periodic_reduction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvanceReceiptsIdPeriodicReduction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvanceReceiptsIdPeriodicReductionMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>) {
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
        .advance_receipts(toValue(params))
        .collection_status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdvanceReceiptsIdCollectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advance_receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdvanceReceiptsIdCollectionStatusMutationOptions<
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
