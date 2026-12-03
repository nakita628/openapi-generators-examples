import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getBudgetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(options?: Parameters<typeof client.budgets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsQueryKey>
  >({
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.budgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.budgets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBudgetsBudgetIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}', params, keyArgs] as const
}

export function getBudgetsBudgetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBudgetsBudgetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getBudgetsBudgetIdAccountsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/accounts', params, keyArgs] as const
}

export function getBudgetsBudgetIdAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdAccountsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdAccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBudgetsBudgetIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBudgetsBudgetIdAccountsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdAccountsAccountIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
) {
  return ['budgets', '/budgets/{budget_id}/accounts/{account_id}', params, params2] as const
}

export function getBudgetsBudgetIdAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdAccountsAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .accounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['accounts']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdAccountsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/accounts/{account_id}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdAccountsAccountIdTransactionsQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .accounts(params2)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdAccountsAccountIdTransactions<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdAccountsAccountIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['accounts']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdAccountsAccountIdTransactionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdCategoriesQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/categories', params, keyArgs] as const
}

export function getBudgetsBudgetIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdCategoriesQueryKey>
  >({
    queryKey: getBudgetsBudgetIdCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['categories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdCategoriesCategoryIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['categories']>[0],
) {
  return ['budgets', '/budgets/{budget_id}/categories/{category_id}', params, params2] as const
}

export function getBudgetsBudgetIdCategoriesCategoryIdQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['categories']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdCategoriesCategoryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .categories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdCategoriesCategoryId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['categories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['categories']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdCategoriesCategoryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/categories/{category_id}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .categories(params2)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdCategoriesCategoryIdTransactions<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['categories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['categories']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdCategoriesCategoryIdTransactionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdMonthsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/months', params, keyArgs] as const
}

export function getBudgetsBudgetIdMonthsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdMonthsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdMonthsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .months.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdMonths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['months']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdMonthsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['months']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdMonthsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdMonthsMonthQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['months']>[0],
) {
  return ['budgets', '/budgets/{budget_id}/months/{month}', params, params2] as const
}

export function getBudgetsBudgetIdMonthsMonthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['months']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdMonthsMonthQueryKey>
  >({
    queryKey: getBudgetsBudgetIdMonthsMonthQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .months(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdMonthsMonth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['months']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdMonthsMonthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdMonthsMonthQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['months']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0],
) {
  return [
    'budgets',
    '/budgets/{budget_id}/months/{month}/categories/{category_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['months']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .months(params2)
        .categories(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdMonthsMonthCategoriesCategoryId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['months']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['months']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.budgets>['months']>['categories']>[0],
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
        .budgets(params)
        .months(params2)
        .categories(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['months']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.budgets>['months']>['categories']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeeLocationsQueryKey(
  params: Parameters<typeof client.budgets>[0],
) {
  return ['budgets', '/budgets/{budget_id}/payee_locations', params] as const
}

export function getBudgetsBudgetIdPayeeLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['payee_locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdPayeeLocationsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeeLocationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payee_locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayeeLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payee_locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdPayeeLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['payee_locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeeLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0],
) {
  return [
    'budgets',
    '/budgets/{budget_id}/payee_locations/{payee_location_id}',
    params,
    params2,
  ] as const
}

export function getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payee_locations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayeeLocationsPayeeLocationId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['payee_locations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payee_locations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeeLocationsPayeeLocationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeesQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/payees', params, keyArgs] as const
}

export function getBudgetsBudgetIdPayeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdPayeesQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['payees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdPayeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['payees']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeesPayeeIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
) {
  return ['budgets', '/budgets/{budget_id}/payees/{payee_id}', params, params2] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeesPayeeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payees(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['payees']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeesPayeeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
) {
  return [
    'budgets',
    '/budgets/{budget_id}/payees/{payee_id}/payee_locations',
    params,
    params2,
  ] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payees(params2)
        .payee_locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayeesPayeeIdPayeeLocations<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['payees']>['payee_locations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'budgets',
    '/budgets/{budget_id}/payees/{payee_id}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .payees(params2)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdPayeesPayeeIdTransactions<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['payees']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['payees']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdPayeesPayeeIdTransactionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdScheduledTransactionsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/scheduled_transactions', params, keyArgs] as const
}

export function getBudgetsBudgetIdScheduledTransactionsQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdScheduledTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .scheduled_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdScheduledTransactions<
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
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdScheduledTransactionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0],
) {
  return [
    'budgets',
    '/budgets/{budget_id}/scheduled_transactions/{scheduled_transaction_id}',
    params,
    params2,
  ] as const
}

export function getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .scheduled_transactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdScheduledTransactionsScheduledTransactionId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['scheduled_transactions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.budgets>['scheduled_transactions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdSettingsQueryKey(params: Parameters<typeof client.budgets>[0]) {
  return ['budgets', '/budgets/{budget_id}/settings', params] as const
}

export function getBudgetsBudgetIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdSettingsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBudgetsBudgetIdTransactionsQueryKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_id}/transactions', params, keyArgs] as const
}

export function getBudgetsBudgetIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdTransactionsQueryKey>
  >({
    queryKey: getBudgetsBudgetIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdTransactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBudgetsBudgetIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBudgetsBudgetIdTransactionsMutationOptions<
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

export function getPatchBudgetsBudgetIdTransactionsMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions', 'PATCH'] as const
}

export function getPatchBudgetsBudgetIdTransactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).transactions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBudgetsBudgetIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBudgetsBudgetIdTransactionsMutationOptions<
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

export function getPostBudgetsBudgetIdTransactionsBulkMutationKey() {
  return ['budgets', '/budgets/{budget_id}/transactions/bulk', 'POST'] as const
}

export function getPostBudgetsBudgetIdTransactionsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).transactions.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBudgetsBudgetIdTransactionsBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['transactions']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBudgetsBudgetIdTransactionsBulkMutationOptions<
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
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).transactions.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBudgetsBudgetIdTransactionsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.budgets>['transactions']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBudgetsBudgetIdTransactionsImportMutationOptions<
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

export function getBudgetsBudgetIdTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
) {
  return ['budgets', '/budgets/{budget_id}/transactions/{transaction_id}', params, params2] as const
}

export function getBudgetsBudgetIdTransactionsTransactionIdQueryOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetIdTransactionsTransactionIdQueryKey>
  >({
    queryKey: getBudgetsBudgetIdTransactionsTransactionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBudgetsBudgetIdTransactionsTransactionId<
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
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBudgetsBudgetIdTransactionsTransactionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.budgets>['transactions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBudgetsBudgetIdTransactionsTransactionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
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
      const { data, error } = await client.budgets(params).transactions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBudgetsBudgetIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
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
  params: Parameters<typeof client.budgets>[0],
  params2: Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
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
        .budgets(params)
        .transactions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBudgetsBudgetIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.budgets>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.budgets>[0],
  params2: () => Parameters<ReturnType<typeof client.budgets>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBudgetsBudgetIdTransactionsTransactionIdMutationOptions<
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
