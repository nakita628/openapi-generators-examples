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

export function getAccountNameValidationKey() {
  return ['account-name-validation'] as const
}

export function getAccountingCategoriesKey() {
  return ['accounting-categories'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getCardInvitationsKey() {
  return ['card-invitations'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getCounterpartiesKey() {
  return ['counterparties'] as const
}

export function getCounterpartyKey() {
  return ['counterparty'] as const
}

export function getDepartmentsKey() {
  return ['departments'] as const
}

export function getExchangeKey() {
  return ['exchange'] as const
}

export function getExchangeReasonsKey() {
  return ['exchange-reasons'] as const
}

export function getExpensesKey() {
  return ['expenses'] as const
}

export function getLabelGroupsKey() {
  return ['label-groups'] as const
}

export function getPayKey() {
  return ['pay'] as const
}

export function getPaymentDraftsKey() {
  return ['payment-drafts'] as const
}

export function getPayoutLinksKey() {
  return ['payout-links'] as const
}

export function getRateKey() {
  return ['rate'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSandboxKey() {
  return ['sandbox'] as const
}

export function getTaxRatesKey() {
  return ['tax-rates'] as const
}

export function getTeamMembersKey() {
  return ['team-members'] as const
}

export function getTransactionKey() {
  return ['transaction'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getTransferKey() {
  return ['transfer'] as const
}

export function getTransferReasonsKey() {
  return ['transfer-reasons'] as const
}

export function getWebhookKey() {
  return ['webhook'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountingCategoriesQueryKey(
  options?: Parameters<(typeof client)['accounting-categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting-categories', '/accounting-categories', keyArgs] as const
}

export function getAccountingCategoriesQueryOptions(
  options?: Parameters<(typeof client)['accounting-categories']['get']>[0],
) {
  return {
    queryKey: getAccountingCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['accounting-categories'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['accounting-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accounting-categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accounting-categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['accounting-categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['accounting-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['accounting-categories'].get({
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

export function getPostAccountingCategoriesMutationKey() {
  return ['accounting-categories', '/accounting-categories', 'POST'] as const
}

export function getPostAccountingCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accounting-categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['accounting-categories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['accounting-categories']['post']>[0]
      options?: Parameters<(typeof client)['accounting-categories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accounting-categories'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accounting-categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accounting-categories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['accounting-categories']['post']>[0]
            options?: Parameters<(typeof client)['accounting-categories']['post']>[1]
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
  const mutationDefaults = getPostAccountingCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCategoriesAccountingCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>,
) {
  return [
    'accounting-categories',
    '/accounting-categories/{accounting_category_id}',
    toValue(params),
  ] as const
}

export function getAccountingCategoriesAccountingCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingCategoriesAccountingCategoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['accounting-categories'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCategoriesAccountingCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCategoriesAccountingCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingCategoriesAccountingCategoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['accounting-categories'](toValue(params)).get({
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

export function getDeleteAccountingCategoriesAccountingCategoryIdMutationKey() {
  return [
    'accounting-categories',
    '/accounting-categories/{accounting_category_id}',
    'DELETE',
  ] as const
}

export function getDeleteAccountingCategoriesAccountingCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['accounting-categories']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingCategoriesAccountingCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accounting-categories'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingCategoriesAccountingCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['accounting-categories']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingCategoriesAccountingCategoryIdMutationOptions<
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

export function getPatchAccountingCategoriesAccountingCategoryIdMutationKey() {
  return [
    'accounting-categories',
    '/accounting-categories/{accounting_category_id}',
    'PATCH',
  ] as const
}

export function getPatchAccountingCategoriesAccountingCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['accounting-categories']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingCategoriesAccountingCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accounting-categories'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingCategoriesAccountingCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['accounting-categories']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['accounting-categories']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['accounting-categories']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['accounting-categories']>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingCategoriesAccountingCategoryIdMutationOptions<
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

export function getPostAccountNameValidationMutationKey() {
  return ['account-name-validation', '/account-name-validation', 'POST'] as const
}

export function getPostAccountNameValidationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-name-validation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-name-validation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account-name-validation']['post']>[0]
      options?: Parameters<(typeof client)['account-name-validation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountNameValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-name-validation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountNameValidation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-name-validation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-name-validation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['account-name-validation']['post']>[0]
            options?: Parameters<(typeof client)['account-name-validation']['post']>[1]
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
  const mutationDefaults = getPostAccountNameValidationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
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

export function getAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{account_id}', toValue(params)] as const
}

export function getAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdBankDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{account_id}/bank-details', toValue(params)] as const
}

export function getAccountsAccountIdBankDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['bank-details']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBankDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        ['bank-details'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBankDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bank-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bank-details']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['bank-details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['bank-details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBankDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['bank-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdBankDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          ['bank-details'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAnalyticsSpendingSearchMutationKey() {
  return ['analytics', '/analytics/spending/search', 'POST'] as const
}

export function getPostAnalyticsSpendingSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.spending.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.spending.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.spending.search.post>[0]
      options?: Parameters<typeof client.analytics.spending.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsSpendingSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.spending.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsSpendingSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.spending.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.spending.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.spending.search.post>[0]
            options?: Parameters<typeof client.analytics.spending.search.post>[1]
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
  const mutationDefaults = getPostAnalyticsSpendingSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsSpendingBreakdownSearchMutationKey() {
  return ['analytics', '/analytics/spending/breakdown/search', 'POST'] as const
}

export function getPostAnalyticsSpendingBreakdownSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.spending.breakdown.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.spending.breakdown.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.spending.breakdown.search.post>[0]
      options?: Parameters<typeof client.analytics.spending.breakdown.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsSpendingBreakdownSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.spending.breakdown.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsSpendingBreakdownSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.spending.breakdown.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.spending.breakdown.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.spending.breakdown.search.post>[0]
            options?: Parameters<typeof client.analytics.spending.breakdown.search.post>[1]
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
  const mutationDefaults = getPostAnalyticsSpendingBreakdownSearchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsIncomeSearchMutationKey() {
  return ['analytics', '/analytics/income/search', 'POST'] as const
}

export function getPostAnalyticsIncomeSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.income.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.income.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.income.search.post>[0]
      options?: Parameters<typeof client.analytics.income.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsIncomeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.income.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsIncomeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.income.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.income.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.income.search.post>[0]
            options?: Parameters<typeof client.analytics.income.search.post>[1]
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
  const mutationDefaults = getPostAnalyticsIncomeSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsIncomeBreakdownSearchMutationKey() {
  return ['analytics', '/analytics/income/breakdown/search', 'POST'] as const
}

export function getPostAnalyticsIncomeBreakdownSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.income.breakdown.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.income.breakdown.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.income.breakdown.search.post>[0]
      options?: Parameters<typeof client.analytics.income.breakdown.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsIncomeBreakdownSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.income.breakdown.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsIncomeBreakdownSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.income.breakdown.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.income.breakdown.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.income.breakdown.search.post>[0]
            options?: Parameters<typeof client.analytics.income.breakdown.search.post>[1]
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
  const mutationDefaults = getPostAnalyticsIncomeBreakdownSearchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsCashflowSearchMutationKey() {
  return ['analytics', '/analytics/cashflow/search', 'POST'] as const
}

export function getPostAnalyticsCashflowSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.cashflow.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.cashflow.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.cashflow.search.post>[0]
      options?: Parameters<typeof client.analytics.cashflow.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsCashflowSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.cashflow.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsCashflowSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.cashflow.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.cashflow.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.cashflow.search.post>[0]
            options?: Parameters<typeof client.analytics.cashflow.search.post>[1]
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
  const mutationDefaults = getPostAnalyticsCashflowSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsTotalWealthSearchMutationKey() {
  return ['analytics', '/analytics/total-wealth/search', 'POST'] as const
}

export function getPostAnalyticsTotalWealthSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analytics)['total-wealth']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.analytics)['total-wealth']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.analytics)['total-wealth']['search']['post']>[0]
      options?: Parameters<(typeof client.analytics)['total-wealth']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsTotalWealthSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics['total-wealth'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsTotalWealthSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analytics)['total-wealth']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.analytics)['total-wealth']['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.analytics)['total-wealth']['search']['post']>[0]
            options?: Parameters<(typeof client.analytics)['total-wealth']['search']['post']>[1]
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
  const mutationDefaults = getPostAnalyticsTotalWealthSearchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsTotalWealthBreakdownSearchMutationKey() {
  return ['analytics', '/analytics/total-wealth/breakdown/search', 'POST'] as const
}

export function getPostAnalyticsTotalWealthBreakdownSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.analytics)['total-wealth']['breakdown']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.analytics)['total-wealth']['breakdown']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.analytics)['total-wealth']['breakdown']['search']['post']>[0]
      options?: Parameters<
        (typeof client.analytics)['total-wealth']['breakdown']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsTotalWealthBreakdownSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics['total-wealth'].breakdown.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsTotalWealthBreakdownSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.analytics)['total-wealth']['breakdown']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.analytics)['total-wealth']['breakdown']['search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.analytics)['total-wealth']['breakdown']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.analytics)['total-wealth']['breakdown']['search']['post']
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
  const mutationDefaults = getPostAnalyticsTotalWealthBreakdownSearchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardInvitationsQueryKey(
  options?: Parameters<(typeof client)['card-invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['card-invitations', '/card-invitations', keyArgs] as const
}

export function getCardInvitationsQueryOptions(
  options?: Parameters<(typeof client)['card-invitations']['get']>[0],
) {
  return {
    queryKey: getCardInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['card-invitations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCardInvitations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['card-invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['card-invitations']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['card-invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['card-invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['card-invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCardInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['card-invitations'].get({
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

export function getPostCardInvitationsMutationKey() {
  return ['card-invitations', '/card-invitations', 'POST'] as const
}

export function getPostCardInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['card-invitations']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['card-invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['card-invitations']['post']>[0]
      options?: Parameters<(typeof client)['card-invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['card-invitations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardInvitations<
  TError = Exclude<Awaited<ReturnType<(typeof client)['card-invitations']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['card-invitations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['card-invitations']['post']>[0]
            options?: Parameters<(typeof client)['card-invitations']['post']>[1]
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
  const mutationDefaults = getPostCardInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardInvitationsCardInvitationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>,
) {
  return ['card-invitations', '/card-invitations/{card_invitation_id}', toValue(params)] as const
}

export function getCardInvitationsCardInvitationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['card-invitations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardInvitationsCardInvitationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['card-invitations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCardInvitationsCardInvitationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardInvitationsCardInvitationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['card-invitations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardInvitationsCardInvitationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['card-invitations'](toValue(params)).get({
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

export function getPatchCardInvitationsCardInvitationIdMutationKey() {
  return ['card-invitations', '/card-invitations/{card_invitation_id}', 'PATCH'] as const
}

export function getPatchCardInvitationsCardInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['card-invitations']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['card-invitations']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCardInvitationsCardInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['card-invitations'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCardInvitationsCardInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['card-invitations']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['card-invitations']>['patch']>[1]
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
  const mutationDefaults = getPatchCardInvitationsCardInvitationIdMutationOptions<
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

export function getPostCardInvitationsCardInvitationIdCancelMutationKey() {
  return ['card-invitations', '/card-invitations/{cardInvitationId}/cancel', 'POST'] as const
}

export function getPostCardInvitationsCardInvitationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardInvitationsCardInvitationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['card-invitations'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCardInvitationsCardInvitationIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['card-invitations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['card-invitations']>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['card-invitations']>['cancel']['post']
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
  const mutationDefaults = getPostCardInvitationsCardInvitationIdCancelMutationOptions<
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

export function getCardsQueryKey(options?: Parameters<typeof client.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards', keyArgs] as const
}

export function getCardsQueryOptions(options?: Parameters<typeof client.cards.get>[0]) {
  return {
    queryKey: getCardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cards.get({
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

export function getPostCardsMutationKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function getPostCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cards.post>[0]
      options?: Parameters<typeof client.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cards.post>[0]
            options?: Parameters<typeof client.cards.post>[1]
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
  const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
) {
  return ['cards', '/cards/{card_id}', toValue(params)] as const
}

export function getCardsCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsCardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsCardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'DELETE'] as const
}

export function getDeleteCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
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
  const mutationDefaults = getDeleteCardsCardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'PATCH'] as const
}

export function getPatchCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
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
  const mutationDefaults = getPatchCardsCardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsCardIdContactsMutationKey() {
  return ['cards', '/cards/{card_id}/contacts', 'PUT'] as const
}

export function getPutCardsCardIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['contacts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['contacts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['contacts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsCardIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsCardIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['contacts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['contacts']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cards>['contacts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['contacts']['put']>[1]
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
  const mutationDefaults = getPutCardsCardIdContactsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCardsCardIdReferencesMutationKey() {
  return ['cards', '/cards/{card_id}/references', 'PUT'] as const
}

export function getPutCardsCardIdReferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['references']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['references']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['references']['put']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['references']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsCardIdReferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).references.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCardsCardIdReferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['references']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['references']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cards>['references']['put']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['references']['put']>[1]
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
  const mutationDefaults = getPutCardsCardIdReferencesMutationOptions<TError, TOnMutateResult>(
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

export function getPostCardsCardIdFreezeMutationKey() {
  return ['cards', '/cards/{card_id}/freeze', 'POST'] as const
}

export function getPostCardsCardIdFreezeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['freeze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['freeze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['freeze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['freeze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdFreezeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).freeze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardIdFreeze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['freeze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['freeze']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['freeze']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['freeze']['post']>[1]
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
  const mutationDefaults = getPostCardsCardIdFreezeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCardsCardIdUnfreezeMutationKey() {
  return ['cards', '/cards/{card_id}/unfreeze', 'POST'] as const
}

export function getPostCardsCardIdUnfreezeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['unfreeze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['unfreeze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['unfreeze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['unfreeze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdUnfreezeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).unfreeze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardIdUnfreeze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['unfreeze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['unfreeze']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['unfreeze']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['unfreeze']['post']>[1]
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
  const mutationDefaults = getPostCardsCardIdUnfreezeMutationOptions<TError, TOnMutateResult>(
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

export function getPostCardsCardIdLockMutationKey() {
  return ['cards', '/cards/{card_id}/lock', 'POST'] as const
}

export function getPostCardsCardIdLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['lock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['lock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['lock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['lock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['lock']['post']>[1]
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
  const mutationDefaults = getPostCardsCardIdLockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCardsCardIdUnlockMutationKey() {
  return ['cards', '/cards/{card_id}/unlock', 'POST'] as const
}

export function getPostCardsCardIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsCardIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(toValue(params)).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardsCardIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['unlock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cards>['unlock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['unlock']['post']>[1]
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
  const mutationDefaults = getPostCardsCardIdUnlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdSensitiveDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
) {
  return ['cards', '/cards/{card_id}/sensitive-details', toValue(params)] as const
}

export function getCardsCardIdSensitiveDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['sensitive-details']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsCardIdSensitiveDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        ['sensitive-details'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsCardIdSensitiveDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['sensitive-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['sensitive-details']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['sensitive-details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['sensitive-details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsCardIdSensitiveDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['sensitive-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsCardIdSensitiveDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          ['sensitive-details'].get({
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

export function getCounterpartiesQueryKey(
  options?: Parameters<typeof client.counterparties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['counterparties', '/counterparties', keyArgs] as const
}

export function getCounterpartiesQueryOptions(
  options?: Parameters<typeof client.counterparties.get>[0],
) {
  return {
    queryKey: getCounterpartiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.counterparties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCounterparties<
  TData = Extract<Awaited<ReturnType<typeof client.counterparties.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.counterparties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.counterparties.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.counterparties.get>>, { error: null }>['data'],
          ReturnType<typeof getCounterpartiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.counterparties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCounterpartiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.counterparties.get({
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

export function getPostCounterpartyMutationKey() {
  return ['counterparty', '/counterparty', 'POST'] as const
}

export function getPostCounterpartyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.counterparty.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.counterparty.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.counterparty.post>[0]
      options?: Parameters<typeof client.counterparty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCounterpartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.counterparty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCounterparty<
  TError = Exclude<Awaited<ReturnType<typeof client.counterparty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.counterparty.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.counterparty.post>[0]
            options?: Parameters<typeof client.counterparty.post>[1]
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
  const mutationDefaults = getPostCounterpartyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCounterpartiesCountriesQueryKey() {
  return ['counterparties', '/counterparties/countries'] as const
}

export function getCounterpartiesCountriesQueryOptions(
  options?: Parameters<typeof client.counterparties.countries.get>[0],
) {
  return {
    queryKey: getCounterpartiesCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.counterparties.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCounterpartiesCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.counterparties.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.counterparties.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.counterparties.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.counterparties.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCounterpartiesCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.counterparties.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCounterpartiesCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.counterparties.countries.get({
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

export function getCounterpartiesFieldsQueryKey(
  options: Parameters<typeof client.counterparties.fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['counterparties', '/counterparties/fields', keyArgs] as const
}

export function getCounterpartiesFieldsQueryOptions(
  options: Parameters<typeof client.counterparties.fields.get>[0],
) {
  return {
    queryKey: getCounterpartiesFieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.counterparties.fields.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCounterpartiesFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.counterparties.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.counterparties.fields.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.counterparties.fields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.counterparties.fields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCounterpartiesFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.counterparties.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCounterpartiesFieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.counterparties.fields.get({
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

export function getCounterpartyCounterpartyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparty>[0]>,
) {
  return ['counterparty', '/counterparty/{counterparty_id}', toValue(params)] as const
}

export function getCounterpartyCounterpartyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparty>[0]>,
  options?: Parameters<ReturnType<typeof client.counterparty>['get']>[0],
) {
  return {
    queryKey: computed(() => getCounterpartyCounterpartyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .counterparty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCounterpartyCounterpartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.counterparty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.counterparty>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.counterparty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.counterparty>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCounterpartyCounterpartyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.counterparty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCounterpartyCounterpartyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .counterparty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCounterpartyCounterpartyIdMutationKey() {
  return ['counterparty', '/counterparty/{counterparty_id}', 'DELETE'] as const
}

export function getDeleteCounterpartyCounterpartyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.counterparty>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.counterparty>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.counterparty>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.counterparty>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.counterparty>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCounterpartyCounterpartyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.counterparty(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCounterpartyCounterpartyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.counterparty>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparty>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.counterparty>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.counterparty>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.counterparty>['delete']>[1]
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
  const mutationDefaults = getDeleteCounterpartyCounterpartyIdMutationOptions<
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

export function getPatchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdMutationKey() {
  return [
    'counterparties',
    '/counterparties/{counterparty_id}/payment-methods/{payment_method_id}',
    'PATCH',
  ] as const
}

export function getPatchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparties>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.counterparties>['payment-methods']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .counterparties(toValue(params))
        ['payment-methods'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.counterparties>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.counterparties>['payment-methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.counterparties>['payment-methods']>['patch']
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
  const mutationDefaults =
    getPatchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getRateQueryKey(options: Parameters<typeof client.rate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate', '/rate', keyArgs] as const
}

export function getRateQueryOptions(options: Parameters<typeof client.rate.get>[0]) {
  return {
    queryKey: getRateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRate<
  TData = Extract<Awaited<ReturnType<typeof client.rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rate.get>>, { error: null }>['data'],
          ReturnType<typeof getRateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rate.get({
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

export function getPostExchangeMutationKey() {
  return ['exchange', '/exchange', 'POST'] as const
}

export function getPostExchangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exchange.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exchange.post>[0]
      options?: Parameters<typeof client.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exchange.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exchange.post>[0]
            options?: Parameters<typeof client.exchange.post>[1]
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
  const mutationDefaults = getPostExchangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExchangeReasonsQueryKey() {
  return ['exchange-reasons', '/exchange-reasons'] as const
}

export function getExchangeReasonsQueryOptions(
  options?: Parameters<(typeof client)['exchange-reasons']['get']>[0],
) {
  return {
    queryKey: getExchangeReasonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['exchange-reasons'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExchangeReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['exchange-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['exchange-reasons']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['exchange-reasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['exchange-reasons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExchangeReasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['exchange-reasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExchangeReasonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['exchange-reasons'].get({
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

export function getExpensesQueryKey(options?: Parameters<typeof client.expenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['expenses', '/expenses', keyArgs] as const
}

export function getExpensesQueryOptions(options?: Parameters<typeof client.expenses.get>[0]) {
  return {
    queryKey: getExpensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.expenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExpenses<
  TData = Extract<Awaited<ReturnType<typeof client.expenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.expenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.expenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.expenses.get>>, { error: null }>['data'],
          ReturnType<typeof getExpensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.expenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExpensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.expenses.get({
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

export function getExpensesExpenseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
) {
  return ['expenses', '/expenses/{expense_id}', toValue(params)] as const
}

export function getExpensesExpenseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
  options?: Parameters<ReturnType<typeof client.expenses>['get']>[0],
) {
  return {
    queryKey: computed(() => getExpensesExpenseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .expenses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExpensesExpenseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.expenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.expenses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.expenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.expenses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExpensesExpenseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.expenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExpensesExpenseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .expenses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExpensesExpenseIdReceiptsReceiptIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.expenses>['receipts']>[0]>,
) {
  return [
    'expenses',
    '/expenses/{expense_id}/receipts/{receipt_id}/content',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getExpensesExpenseIdReceiptsReceiptIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.expenses>['receipts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getExpensesExpenseIdReceiptsReceiptIdContentQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .expenses(toValue(params))
        .receipts(toValue(params2))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExpensesExpenseIdReceiptsReceiptIdContent<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.expenses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.expenses>['receipts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExpensesExpenseIdReceiptsReceiptIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.expenses>['receipts']>['content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getExpensesExpenseIdReceiptsReceiptIdContentQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .expenses(toValue(params))
          .receipts(toValue(params2))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelGroupsQueryKey(
  options?: Parameters<(typeof client)['label-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['label-groups', '/label-groups', keyArgs] as const
}

export function getLabelGroupsQueryOptions(
  options?: Parameters<(typeof client)['label-groups']['get']>[0],
) {
  return {
    queryKey: getLabelGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['label-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabelGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['label-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['label-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['label-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['label-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['label-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['label-groups'].get({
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

export function getPostLabelGroupsMutationKey() {
  return ['label-groups', '/label-groups', 'POST'] as const
}

export function getPostLabelGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['label-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['label-groups']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['label-groups']['post']>[0]
      options?: Parameters<(typeof client)['label-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabelGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['label-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['label-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['label-groups']['post']>[0]
            options?: Parameters<(typeof client)['label-groups']['post']>[1]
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
  const mutationDefaults = getPostLabelGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
) {
  return ['label-groups', '/label-groups/{group_id}', toValue(params)] as const
}

export function getLabelGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['label-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['label-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabelGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['label-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['label-groups'](toValue(params)).get({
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

export function getDeleteLabelGroupsGroupIdMutationKey() {
  return ['label-groups', '/label-groups/{group_id}', 'DELETE'] as const
}

export function getDeleteLabelGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['label-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['label-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['label-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['label-groups']>['delete']>[1]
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
  const mutationDefaults = getDeleteLabelGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchLabelGroupsGroupIdMutationKey() {
  return ['label-groups', '/label-groups/{group_id}', 'PATCH'] as const
}

export function getPatchLabelGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['label-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['label-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLabelGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLabelGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['label-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['label-groups']>['patch']>[1]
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
  const mutationDefaults = getPatchLabelGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getLabelGroupsGroupIdLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['label-groups', '/label-groups/{group_id}/labels', toValue(params), keyArgs] as const
}

export function getLabelGroupsGroupIdLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelGroupsGroupIdLabelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['label-groups'](toValue(params)).labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabelGroupsGroupIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelGroupsGroupIdLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelGroupsGroupIdLabelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['label-groups'](toValue(params)).labels.get({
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

export function getPostLabelGroupsGroupIdLabelsMutationKey() {
  return ['label-groups', '/label-groups/{group_id}/labels', 'POST'] as const
}

export function getPostLabelGroupsGroupIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelGroupsGroupIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'](toValue(params)).labels.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostLabelGroupsGroupIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['label-groups']>['labels']['post']>[1]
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
  const mutationDefaults = getPostLabelGroupsGroupIdLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLabelGroupsGroupIdLabelsLabelIdMutationKey() {
  return ['label-groups', '/label-groups/{group_id}/labels/{label_id}', 'DELETE'] as const
}

export function getDeleteLabelGroupsGroupIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['label-groups']>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelGroupsGroupIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'](toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelGroupsGroupIdLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['label-groups']>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['delete']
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
  const mutationDefaults = getDeleteLabelGroupsGroupIdLabelsLabelIdMutationOptions<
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

export function getPatchLabelGroupsGroupIdLabelsLabelIdMutationKey() {
  return ['label-groups', '/label-groups/{group_id}/labels/{label_id}', 'PATCH'] as const
}

export function getPatchLabelGroupsGroupIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['label-groups']>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLabelGroupsGroupIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['label-groups'](toValue(params))
        .labels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLabelGroupsGroupIdLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['label-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['label-groups']>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['label-groups']>['labels']>['patch']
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
  const mutationDefaults = getPatchLabelGroupsGroupIdLabelsLabelIdMutationOptions<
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

export function getPaymentDraftsQueryKey(
  options?: Parameters<(typeof client)['payment-drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment-drafts', '/payment-drafts', keyArgs] as const
}

export function getPaymentDraftsQueryOptions(
  options?: Parameters<(typeof client)['payment-drafts']['get']>[0],
) {
  return {
    queryKey: getPaymentDraftsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-drafts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentDrafts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['payment-drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-drafts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-drafts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['payment-drafts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDraftsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['payment-drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentDraftsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-drafts'].get({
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

export function getPostPaymentDraftsMutationKey() {
  return ['payment-drafts', '/payment-drafts', 'POST'] as const
}

export function getPostPaymentDraftsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-drafts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['payment-drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['payment-drafts']['post']>[0]
      options?: Parameters<(typeof client)['payment-drafts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDrafts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-drafts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-drafts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['payment-drafts']['post']>[0]
            options?: Parameters<(typeof client)['payment-drafts']['post']>[1]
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
  const mutationDefaults = getPostPaymentDraftsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentDraftsPaymentDraftIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
) {
  return ['payment-drafts', '/payment-drafts/{payment_draft_id}', toValue(params)] as const
}

export function getPaymentDraftsPaymentDraftIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentDraftsPaymentDraftIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-drafts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentDraftsPaymentDraftId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentDraftsPaymentDraftIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentDraftsPaymentDraftIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-drafts'](toValue(params)).get({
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

export function getDeletePaymentDraftsPaymentDraftIdMutationKey() {
  return ['payment-drafts', '/payment-drafts/{payment_draft_id}', 'DELETE'] as const
}

export function getDeletePaymentDraftsPaymentDraftIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['payment-drafts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentDraftsPaymentDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentDraftsPaymentDraftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['payment-drafts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['delete']>[1]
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
  const mutationDefaults = getDeletePaymentDraftsPaymentDraftIdMutationOptions<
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

export function getPatchPaymentDraftsPaymentDraftIdMutationKey() {
  return ['payment-drafts', '/payment-drafts/{payment_draft_id}', 'PATCH'] as const
}

export function getPatchPaymentDraftsPaymentDraftIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-drafts']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentDraftsPaymentDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentDraftsPaymentDraftId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['payment-drafts']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['patch']>[1]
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
  const mutationDefaults = getPatchPaymentDraftsPaymentDraftIdMutationOptions<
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

export function getPostPaymentDraftsPaymentDraftIdPaymentsMutationKey() {
  return ['payment-drafts', '/payment-drafts/{payment_draft_id}/payments', 'POST'] as const
}

export function getPostPaymentDraftsPaymentDraftIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentDraftsPaymentDraftIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'](toValue(params)).payments.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentDraftsPaymentDraftIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['payment-drafts']>['payments']['post']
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
  const mutationDefaults = getPostPaymentDraftsPaymentDraftIdPaymentsMutationOptions<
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

export function getDeletePaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationKey() {
  return [
    'payment-drafts',
    '/payment-drafts/{payment_draft_id}/payments/{payment_id}',
    'DELETE',
  ] as const
}

export function getDeletePaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'](toValue(params))
        .payments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentDraftsPaymentDraftIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['delete']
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
  const mutationDefaults = getDeletePaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationOptions<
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

export function getPatchPaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationKey() {
  return [
    'payment-drafts',
    '/payment-drafts/{payment_draft_id}/payments/{payment_id}',
    'PATCH',
  ] as const
}

export function getPatchPaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-drafts'](toValue(params))
        .payments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentDraftsPaymentDraftIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-drafts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['payment-drafts']>['payments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['payment-drafts']>['payments']>['patch']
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
  const mutationDefaults = getPatchPaymentDraftsPaymentDraftIdPaymentsPaymentIdMutationOptions<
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

export function getPayoutLinksQueryKey(
  options?: Parameters<(typeof client)['payout-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payout-links', '/payout-links', keyArgs] as const
}

export function getPayoutLinksQueryOptions(
  options?: Parameters<(typeof client)['payout-links']['get']>[0],
) {
  return {
    queryKey: getPayoutLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payout-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayoutLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['payout-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['payout-links']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payout-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['payout-links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayoutLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['payout-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPayoutLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payout-links'].get({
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

export function getPostPayoutLinksMutationKey() {
  return ['payout-links', '/payout-links', 'POST'] as const
}

export function getPostPayoutLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payout-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['payout-links']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['payout-links']['post']>[0]
      options?: Parameters<(typeof client)['payout-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayoutLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payout-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayoutLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payout-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payout-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['payout-links']['post']>[0]
            options?: Parameters<(typeof client)['payout-links']['post']>[1]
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
  const mutationDefaults = getPostPayoutLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayoutLinksPayoutLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payout-links']>[0]>,
) {
  return ['payout-links', '/payout-links/{payout_link_id}', toValue(params)] as const
}

export function getPayoutLinksPayoutLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payout-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['payout-links']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPayoutLinksPayoutLinkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payout-links'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayoutLinksPayoutLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payout-links']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPayoutLinksPayoutLinkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payout-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPayoutLinksPayoutLinkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payout-links'](toValue(params)).get({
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

export function getPostPayoutLinksPayoutLinkIdCancelMutationKey() {
  return ['payout-links', '/payout-links/{payout_link_id}/cancel', 'POST'] as const
}

export function getPostPayoutLinksPayoutLinkIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payout-links']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['payout-links']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['payout-links']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayoutLinksPayoutLinkIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payout-links'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPayoutLinksPayoutLinkIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payout-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payout-links']>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['payout-links']>['cancel']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['payout-links']>['cancel']['post']>[1]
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
  const mutationDefaults = getPostPayoutLinksPayoutLinkIdCancelMutationOptions<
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

export function getPostSandboxTransactionsIdActionMutationKey() {
  return ['sandbox', '/sandbox/transactions/{id}/{action}', 'POST'] as const
}

export function getPostSandboxTransactionsIdActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox.transactions>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTransactionsIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox
        .transactions(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxTransactionsIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox.transactions>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox.transactions>>['post']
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
  const mutationDefaults = getPostSandboxTransactionsIdActionMutationOptions<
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

export function getPostSandboxTopupMutationKey() {
  return ['sandbox', '/sandbox/topup', 'POST'] as const
}

export function getPostSandboxTopupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.topup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sandbox.topup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.topup.post>[0]
      options?: Parameters<typeof client.sandbox.topup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxTopupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.topup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxTopup<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.topup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandbox.topup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.topup.post>[0]
            options?: Parameters<typeof client.sandbox.topup.post>[1]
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
  const mutationDefaults = getPostSandboxTopupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaxRatesQueryKey(options?: Parameters<(typeof client)['tax-rates']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax-rates', '/tax-rates', keyArgs] as const
}

export function getTaxRatesQueryOptions(
  options?: Parameters<(typeof client)['tax-rates']['get']>[0],
) {
  return {
    queryKey: getTaxRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['tax-rates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tax-rates']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tax-rates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['tax-rates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tax-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['tax-rates'].get({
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

export function getPostTaxRatesMutationKey() {
  return ['tax-rates', '/tax-rates', 'POST'] as const
}

export function getPostTaxRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tax-rates']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['tax-rates']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['tax-rates']['post']>[0]
      options?: Parameters<(typeof client)['tax-rates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tax-rates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxRates<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tax-rates']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tax-rates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['tax-rates']['post']>[0]
            options?: Parameters<(typeof client)['tax-rates']['post']>[1]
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
  const mutationDefaults = getPostTaxRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaxRatesTaxRateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>,
) {
  return ['tax-rates', '/tax-rates/{tax_rate_id}', toValue(params)] as const
}

export function getTaxRatesTaxRateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['tax-rates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaxRatesTaxRateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['tax-rates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRatesTaxRateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxRatesTaxRateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['tax-rates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaxRatesTaxRateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['tax-rates'](toValue(params)).get({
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

export function getDeleteTaxRatesTaxRateIdMutationKey() {
  return ['tax-rates', '/tax-rates/{tax_rate_id}', 'DELETE'] as const
}

export function getDeleteTaxRatesTaxRateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['tax-rates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['tax-rates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaxRatesTaxRateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tax-rates'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaxRatesTaxRateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['tax-rates']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['tax-rates']>['delete']>[1]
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
  const mutationDefaults = getDeleteTaxRatesTaxRateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTaxRatesTaxRateIdMutationKey() {
  return ['tax-rates', '/tax-rates/{tax_rate_id}', 'PATCH'] as const
}

export function getPatchTaxRatesTaxRateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['tax-rates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['tax-rates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTaxRatesTaxRateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tax-rates'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTaxRatesTaxRateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['tax-rates']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['tax-rates']>['patch']>[1]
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
  const mutationDefaults = getPatchTaxRatesTaxRateIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamMembersQueryKey(
  options?: Parameters<(typeof client)['team-members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team-members', '/team-members', keyArgs] as const
}

export function getTeamMembersQueryOptions(
  options?: Parameters<(typeof client)['team-members']['get']>[0],
) {
  return {
    queryKey: getTeamMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['team-members'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team-members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team-members']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['team-members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['team-members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['team-members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['team-members'].get({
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

export function getPostTeamMembersMutationKey() {
  return ['team-members', '/team-members', 'POST'] as const
}

export function getPostTeamMembersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team-members']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['team-members']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['team-members']['post']>[0]
      options?: Parameters<(typeof client)['team-members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamMembers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team-members']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['team-members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['team-members']['post']>[0]
            options?: Parameters<(typeof client)['team-members']['post']>[1]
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
  const mutationDefaults = getPostTeamMembersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamMembersTeamMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
) {
  return ['team-members', '/team-members/{team_member_id}', toValue(params)] as const
}

export function getTeamMembersTeamMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['team-members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamMembersTeamMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['team-members'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamMembersTeamMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamMembersTeamMemberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['team-members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamMembersTeamMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['team-members'](toValue(params)).get({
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

export function getDeleteTeamMembersTeamMemberIdMutationKey() {
  return ['team-members', '/team-members/{team_member_id}', 'DELETE'] as const
}

export function getDeleteTeamMembersTeamMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['team-members']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamMembersTeamMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamMembersTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['team-members']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['team-members']>['delete']>[1]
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
  const mutationDefaults = getDeleteTeamMembersTeamMemberIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutTeamMembersTeamMemberIdDepartmentMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/department', 'PUT'] as const
}

export function getPutTeamMembersTeamMemberIdDepartmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['department']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['department']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['team-members']>['department']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['department']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamMembersTeamMemberIdDepartmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).department.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamMembersTeamMemberIdDepartment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['department']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['department']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['team-members']>['department']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['team-members']>['department']['put']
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
  const mutationDefaults = getPutTeamMembersTeamMemberIdDepartmentMutationOptions<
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

export function getDeleteTeamMembersTeamMemberIdDepartmentMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/department', 'DELETE'] as const
}

export function getDeleteTeamMembersTeamMemberIdDepartmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['team-members']>['department']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['department']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['team-members']>['department']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['department']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamMembersTeamMemberIdDepartmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).department.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamMembersTeamMemberIdDepartment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['team-members']>['department']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['team-members']>['department']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['team-members']>['department']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['team-members']>['department']['delete']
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
  const mutationDefaults = getDeleteTeamMembersTeamMemberIdDepartmentMutationOptions<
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

export function getPutTeamMembersTeamMemberIdManagerMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/manager', 'PUT'] as const
}

export function getPutTeamMembersTeamMemberIdManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['team-members']>['manager']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['manager']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamMembersTeamMemberIdManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).manager.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamMembersTeamMemberIdManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['team-members']>['manager']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['team-members']>['manager']['put']>[1]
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
  const mutationDefaults = getPutTeamMembersTeamMemberIdManagerMutationOptions<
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

export function getDeleteTeamMembersTeamMemberIdManagerMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/manager', 'DELETE'] as const
}

export function getDeleteTeamMembersTeamMemberIdManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['team-members']>['manager']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['manager']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamMembersTeamMemberIdManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).manager.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamMembersTeamMemberIdManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['manager']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['team-members']>['manager']['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['team-members']>['manager']['delete']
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
  const mutationDefaults = getDeleteTeamMembersTeamMemberIdManagerMutationOptions<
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

export function getPutTeamMembersTeamMemberIdRoleMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/role', 'PUT'] as const
}

export function getPutTeamMembersTeamMemberIdRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['role']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['team-members']>['role']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['role']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamMembersTeamMemberIdRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).role.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamMembersTeamMemberIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['role']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['team-members']>['role']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['team-members']>['role']['put']>[1]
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
  const mutationDefaults = getPutTeamMembersTeamMemberIdRoleMutationOptions<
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

export function getPostTeamMembersTeamMemberIdSuspendMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/suspend', 'POST'] as const
}

export function getPostTeamMembersTeamMemberIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['team-members']>['suspend']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamMembersTeamMemberIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).suspend.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamMembersTeamMemberIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['suspend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['team-members']>['suspend']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['team-members']>['suspend']['post']>[1]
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
  const mutationDefaults = getPostTeamMembersTeamMemberIdSuspendMutationOptions<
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

export function getPostTeamMembersTeamMemberIdUnsuspendMutationKey() {
  return ['team-members', '/team-members/{team_member_id}/unsuspend', 'POST'] as const
}

export function getPostTeamMembersTeamMemberIdUnsuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamMembersTeamMemberIdUnsuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['team-members'](toValue(params)).unsuspend.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamMembersTeamMemberIdUnsuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['team-members']>['unsuspend']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['team-members']>['unsuspend']['post']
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
  const mutationDefaults = getPostTeamMembersTeamMemberIdUnsuspendMutationOptions<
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

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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

export function getDepartmentsQueryKey(options?: Parameters<typeof client.departments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['departments', '/departments', keyArgs] as const
}

export function getDepartmentsQueryOptions(options?: Parameters<typeof client.departments.get>[0]) {
  return {
    queryKey: getDepartmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.departments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDepartments<
  TData = Extract<Awaited<ReturnType<typeof client.departments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.departments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.departments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.departments.get>>, { error: null }>['data'],
          ReturnType<typeof getDepartmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.departments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDepartmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.departments.get({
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

export function getPostDepartmentsMutationKey() {
  return ['departments', '/departments', 'POST'] as const
}

export function getPostDepartmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.departments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.departments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.departments.post>[0]
      options?: Parameters<typeof client.departments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDepartmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.departments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDepartments<
  TError = Exclude<Awaited<ReturnType<typeof client.departments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.departments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.departments.post>[0]
            options?: Parameters<typeof client.departments.post>[1]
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
  const mutationDefaults = getPostDepartmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDepartmentsDepartmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>,
) {
  return ['departments', '/departments/{department_id}', toValue(params)] as const
}

export function getDepartmentsDepartmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>,
  options?: Parameters<ReturnType<typeof client.departments>['get']>[0],
) {
  return {
    queryKey: computed(() => getDepartmentsDepartmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .departments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDepartmentsDepartmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.departments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.departments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.departments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDepartmentsDepartmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.departments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDepartmentsDepartmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .departments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDepartmentsDepartmentIdMutationKey() {
  return ['departments', '/departments/{department_id}', 'DELETE'] as const
}

export function getDeleteDepartmentsDepartmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.departments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.departments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.departments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.departments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDepartmentsDepartmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.departments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDepartmentsDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.departments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.departments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.departments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.departments>['delete']>[1]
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
  const mutationDefaults = getDeleteDepartmentsDepartmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDepartmentsDepartmentIdMutationKey() {
  return ['departments', '/departments/{department_id}', 'PATCH'] as const
}

export function getPatchDepartmentsDepartmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.departments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.departments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.departments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDepartmentsDepartmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.departments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDepartmentsDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.departments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.departments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.departments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.departments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.departments>['patch']>[1]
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
  const mutationDefaults = getPatchDepartmentsDepartmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions(
  options?: Parameters<typeof client.transactions.get>[0],
) {
  return {
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactions.get({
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

export function getTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transaction>[0]>,
  options?: Parameters<ReturnType<typeof client.transaction>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transaction', '/transaction/{id}', toValue(params), keyArgs] as const
}

export function getTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transaction>[0]>,
  options?: Parameters<ReturnType<typeof client.transaction>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transaction(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transaction>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transaction>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransactionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transaction(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPayMutationKey() {
  return ['pay', '/pay', 'POST'] as const
}

export function getPostPayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pay.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pay.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pay.post>[0]
      options?: Parameters<typeof client.pay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPay<
  TError = Exclude<Awaited<ReturnType<typeof client.pay.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pay.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pay.post>[0]
            options?: Parameters<typeof client.pay.post>[1]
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
  const mutationDefaults = getPostPayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPayIndicativeQuoteMutationKey() {
  return ['pay', '/pay/indicative-quote', 'POST'] as const
}

export function getPostPayIndicativeQuoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pay)['indicative-quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pay)['indicative-quote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.pay)['indicative-quote']['post']>[0]
      options?: Parameters<(typeof client.pay)['indicative-quote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayIndicativeQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pay['indicative-quote'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayIndicativeQuote<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pay)['indicative-quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.pay)['indicative-quote']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.pay)['indicative-quote']['post']>[0]
            options?: Parameters<(typeof client.pay)['indicative-quote']['post']>[1]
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
  const mutationDefaults = getPostPayIndicativeQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPayFieldsMutationKey() {
  return ['pay', '/pay/fields', 'POST'] as const
}

export function getPostPayFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pay.fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pay.fields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pay.fields.post>[0]
      options?: Parameters<typeof client.pay.fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pay.fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayFields<
  TError = Exclude<Awaited<ReturnType<typeof client.pay.fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pay.fields.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pay.fields.post>[0]
            options?: Parameters<typeof client.pay.fields.post>[1]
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
  const mutationDefaults = getPostPayFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransferMutationKey() {
  return ['transfer', '/transfer', 'POST'] as const
}

export function getPostTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfer.post>[0]
      options?: Parameters<typeof client.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transfer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transfer.post>[0]
            options?: Parameters<typeof client.transfer.post>[1]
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
  const mutationDefaults = getPostTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransferReasonsQueryKey() {
  return ['transfer-reasons', '/transfer-reasons'] as const
}

export function getTransferReasonsQueryOptions(
  options?: Parameters<(typeof client)['transfer-reasons']['get']>[0],
) {
  return {
    queryKey: getTransferReasonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['transfer-reasons'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransferReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transfer-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transfer-reasons']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transfer-reasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['transfer-reasons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransferReasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['transfer-reasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransferReasonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['transfer-reasons'].get({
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

export function getWebhookQueryKey() {
  return ['webhook', '/webhook'] as const
}

export function getWebhookQueryOptions(options?: Parameters<typeof client.webhook.get>[0]) {
  return {
    queryKey: getWebhookQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhookQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhook.get({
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

export function getPostWebhookMutationKey() {
  return ['webhook', '/webhook', 'POST'] as const
}

export function getPostWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhook.post>[0]
      options?: Parameters<typeof client.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhook.post>[0]
            options?: Parameters<typeof client.webhook.post>[1]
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
  const mutationDefaults = getPostWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhookMutationKey() {
  return ['webhook', '/webhook', 'DELETE'] as const
}

export function getDeleteWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhook.delete>[0]
      options?: Parameters<typeof client.webhook.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.webhook.delete>[0]
            options?: Parameters<typeof client.webhook.delete>[1]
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
  const mutationDefaults = getDeleteWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey() {
  return ['webhooks', '/webhooks'] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{webhook_id}', toValue(params)] as const
}

export function getWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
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
  const mutationDefaults = getPatchWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksWebhookIdRotateSigningSecretMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/rotate-signing-secret', 'POST'] as const
}

export function getPostWebhooksWebhookIdRotateSigningSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdRotateSigningSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        ['rotate-signing-secret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdRotateSigningSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks>['rotate-signing-secret']['post']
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
  const mutationDefaults = getPostWebhooksWebhookIdRotateSigningSecretMutationOptions<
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

export function getWebhooksWebhookIdFailedEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['failed-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_id}/failed-events', toValue(params), keyArgs] as const
}

export function getWebhooksWebhookIdFailedEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['failed-events']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdFailedEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        ['failed-events'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookIdFailedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['failed-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['failed-events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['failed-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['failed-events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdFailedEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['failed-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdFailedEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          ['failed-events'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
