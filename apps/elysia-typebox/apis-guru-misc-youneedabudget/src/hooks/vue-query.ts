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

export function getBudgetsKey() {
  return ['budgets'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getBudgetsQueryKey(options?: Parameters<typeof client.budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets', keyArgs] as const
}

export function getBudgetsQueryOptions(options?: Parameters<typeof client.budgets.get>[0]) {
  return {
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.budgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
          ReturnType<typeof getBudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBudgetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.budgets.get({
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

export function getBudgetsBudgetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/accounts', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdAccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdAccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBudgetsBudgetIdAccountsMutationKey() {
  return ['budgets', '/budgets/{budget_id}/accounts', 'POST'] as const
}

export function getPostBudgetsBudgetIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.budgets>['accounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBudgetsBudgetIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.budgets(toValue(params)).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBudgetsBudgetIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.budgets>['accounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['accounts']['post']>[1]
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
  const mutationDefaults = getPostBudgetsBudgetIdAccountsMutationOptions<TError, TOnMutateResult>(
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

export function getBudgetsBudgetIdAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/accounts/{account_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdAccountsAccountIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .accounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdAccountsAccountIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .accounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/accounts/{account_id}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdAccountsAccountIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .accounts(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdAccountsAccountIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .accounts(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/categories', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdCategoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdCategoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdCategoriesCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/categories/{category_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdCategoriesCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdCategoriesCategoryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .categories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdCategoriesCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdCategoriesCategoryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .categories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/categories/{category_id}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .categories(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdCategoriesCategoryIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .categories(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdMonthsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/months', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdMonthsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdMonthsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .months.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdMonths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdMonthsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdMonthsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .months.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdMonthsMonthQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/months/{month}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdMonthsMonthQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdMonthsMonthQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .months(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdMonthsMonth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdMonthsMonthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdMonthsMonthQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .months(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0]
  >,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/months/{month}/categories/{category_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .months(toValue(params2))
        .categories(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdMonthsMonthCategoriesCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .months(toValue(params2))
          .categories(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdMutationKey() {
  return [
    'budgets',
    '/budgets/{budget_id}/months/{month}/categories/{category_id}',
    'PATCH',
  ] as const
}

export function getPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .months(toValue(params2))
        .categories(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBudgetsBudgetIdMonthsMonthCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['months']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
              >['patch']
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
  const mutationDefaults = getPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeeLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
) {
  return ['budgets', '/budgets/{budget_id}/payee_locations', toValue(params)] as const
}

export function getBudgetsBudgetIdPayeeLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['payee_locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdPayeeLocationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payee_locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayeeLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeeLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['payee_locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdPayeeLocationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payee_locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/payee_locations/{payee_location_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payee_locations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayeeLocationsPayeeLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payee_locations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/payees', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdPayeesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdPayeesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdPayeesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeesPayeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/payees/{payee_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdPayeesPayeeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payees(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdPayeesPayeeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payees(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/payees/{payee_id}/payee_locations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payees(toValue(params2))
        .payee_locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayeesPayeeIdPayeeLocations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payees(toValue(params2))
          .payee_locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/payees/{payee_id}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .payees(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdPayeesPayeeIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['payees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .payees(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdScheduledTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/scheduled_transactions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdScheduledTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdScheduledTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .scheduled_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdScheduledTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdScheduledTransactionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .scheduled_transactions.get({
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

export function getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0]
  >,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/scheduled_transactions/{scheduled_transaction_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .scheduled_transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdScheduledTransactionsScheduledTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .scheduled_transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
) {
  return ['budgets', '/budgets/{budget_id}/settings', toValue(params)] as const
}

export function getBudgetsBudgetIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBudgetsBudgetIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/transactions', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBudgetsBudgetIdTransactionsMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions', 'POST'] as const
}

export function getPostBudgetsBudgetIdTransactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.budgets>['transactions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['transactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBudgetsBudgetIdTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.budgets(toValue(params)).transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBudgetsBudgetIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.budgets>['transactions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['transactions']['post']>[1]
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
  const mutationDefaults = getPostBudgetsBudgetIdTransactionsMutationOptions<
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

export function getPatchBudgetsBudgetIdTransactionsMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions', 'PATCH'] as const
}

export function getPatchBudgetsBudgetIdTransactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.budgets>['transactions']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['transactions']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBudgetsBudgetIdTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBudgetsBudgetIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.budgets>['transactions']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['transactions']['patch']>[1]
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
  const mutationDefaults = getPatchBudgetsBudgetIdTransactionsMutationOptions<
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

export function getPostBudgetsBudgetIdTransactionsBulkMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions/bulk', 'POST'] as const
}

export function getPostBudgetsBudgetIdTransactionsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBudgetsBudgetIdTransactionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBudgetsBudgetIdTransactionsBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.budgets>['transactions']['bulk']['post']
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
  const mutationDefaults = getPostBudgetsBudgetIdTransactionsBulkMutationOptions<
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

export function getPostBudgetsBudgetIdTransactionsImportMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions/import', 'POST'] as const
}

export function getPostBudgetsBudgetIdTransactionsImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.budgets>['transactions']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.budgets>['transactions']['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['transactions']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBudgetsBudgetIdTransactionsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBudgetsBudgetIdTransactionsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.budgets>['transactions']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.budgets>['transactions']['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.budgets>['transactions']['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.budgets>['transactions']['import']['post']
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
  const mutationDefaults = getPostBudgetsBudgetIdTransactionsImportMutationOptions<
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

export function getBudgetsBudgetIdTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
) {
  return [
    'budgets',
    '/budgets/{budget_id}/transactions/{transaction_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBudgetsBudgetIdTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetIdTransactionsTransactionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetIdTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBudgetsBudgetIdTransactionsTransactionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBudgetsBudgetIdTransactionsTransactionIdMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions/{transaction_id}', 'PUT'] as const
}

export function getPutBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBudgetsBudgetIdTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBudgetsBudgetIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']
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
  const mutationDefaults = getPutBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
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

export function getDeleteBudgetsBudgetIdTransactionsTransactionIdMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions/{transaction_id}', 'DELETE'] as const
}

export function getDeleteBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBudgetsBudgetIdTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .transactions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBudgetsBudgetIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.budgets>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']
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
  const mutationDefaults = getDeleteBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions(options?: Parameters<typeof client.user.get>[0]) {
  return {
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.get({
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
