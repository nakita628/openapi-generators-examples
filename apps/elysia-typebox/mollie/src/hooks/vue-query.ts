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

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostOauth2TokensMutationKey() {
  return ['oauth2', '/oauth2/tokens', 'POST'] as const
}

export function getPostOauth2TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.tokens.post>[0]
      options: Parameters<typeof client.oauth2.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.tokens.post>[0]
            options: Parameters<typeof client.oauth2.tokens.post>[1]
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
  const mutationDefaults = getPostOauth2TokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOauth2TokensMutationKey() {
  return ['oauth2', '/oauth2/tokens', 'DELETE'] as const
}

export function getDeleteOauth2TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.tokens.delete>[0]
      options: Parameters<typeof client.oauth2.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOauth2TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOauth2Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.tokens.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.tokens.delete>[0]
            options: Parameters<typeof client.oauth2.tokens.delete>[1]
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
  const mutationDefaults = getDeleteOauth2TokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BalancesQueryKey(options?: Parameters<typeof client.v2.balances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances', keyArgs] as const
}

export function getV2BalancesQueryOptions(options?: Parameters<typeof client.v2.balances.get>[0]) {
  return {
    queryKey: getV2BalancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Balances<
  TData = Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
          ReturnType<typeof getV2BalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BalancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.balances.get({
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

export function getV2BalancesBalanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}', toValue(params), keyArgs] as const
}

export function getV2BalancesBalanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BalancesBalanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .balances(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BalancesBalanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BalancesBalanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BalancesBalanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .balances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BalancesPrimaryQueryKey() {
  return ['v2', '/v2/balances/primary'] as const
}

export function getV2BalancesPrimaryQueryOptions(
  options?: Parameters<typeof client.v2.balances.primary.get>[0],
) {
  return {
    queryKey: getV2BalancesPrimaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.balances.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2BalancesPrimary<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.primary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BalancesPrimaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BalancesPrimaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.balances.primary.get({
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

export function getV2BalancesBalanceIdReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}/report', toValue(params), keyArgs] as const
}

export function getV2BalancesBalanceIdReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BalancesBalanceIdReportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .balances(toValue(params))
        .report.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BalancesBalanceIdReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BalancesBalanceIdReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BalancesBalanceIdReportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .balances(toValue(params))
          .report.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BalancesBalanceIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}/transactions', toValue(params), keyArgs] as const
}

export function getV2BalancesBalanceIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BalancesBalanceIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .balances(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BalancesBalanceIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.balances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BalancesBalanceIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BalancesBalanceIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .balances(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ReportsMutationKey() {
  return ['v2', '/v2/reports', 'POST'] as const
}

export function getPostV2ReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.reports.post>[0]
      options?: Parameters<typeof client.v2.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Reports<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.reports.post>[0]
            options?: Parameters<typeof client.v2.reports.post>[1]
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
  const mutationDefaults = getPostV2ReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
) {
  return ['v2', '/v2/reports/{reportId}', toValue(params)] as const
}

export function getV2ReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ReportsReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ReportsReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SettlementsQueryKey(
  options?: Parameters<typeof client.v2.settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements', keyArgs] as const
}

export function getV2SettlementsQueryOptions(
  options?: Parameters<typeof client.v2.settlements.get>[0],
) {
  return {
    queryKey: getV2SettlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Settlements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SettlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SettlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.settlements.get({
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

export function getV2SettlementsSettlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
) {
  return ['v2', '/v2/settlements/{settlementId}', toValue(params)] as const
}

export function getV2SettlementsSettlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SettlementsSettlementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .settlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsSettlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SettlementsSettlementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .settlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SettlementsOpenQueryKey() {
  return ['v2', '/v2/settlements/open'] as const
}

export function getV2SettlementsOpenQueryOptions(
  options?: Parameters<typeof client.v2.settlements.open.get>[0],
) {
  return {
    queryKey: getV2SettlementsOpenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.settlements.open.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsOpen<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.open.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsOpenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.open.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SettlementsOpenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.settlements.open.get({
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

export function getV2SettlementsNextQueryKey() {
  return ['v2', '/v2/settlements/next'] as const
}

export function getV2SettlementsNextQueryOptions(
  options?: Parameters<typeof client.v2.settlements.next.get>[0],
) {
  return {
    queryKey: getV2SettlementsNextQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.settlements.next.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsNext<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.next.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.next.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SettlementsNextQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.settlements.next.get({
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

export function getV2SettlementsSettlementIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/payments', toValue(params), keyArgs] as const
}

export function getV2SettlementsSettlementIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SettlementsSettlementIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .settlements(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsSettlementIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsSettlementIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SettlementsSettlementIdPaymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .settlements(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdCapturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/captures', toValue(params), keyArgs] as const
}

export function getV2SettlementsSettlementIdCapturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SettlementsSettlementIdCapturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .settlements(toValue(params))
        .captures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsSettlementIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsSettlementIdCapturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SettlementsSettlementIdCapturesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .settlements(toValue(params))
          .captures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdRefundsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/refunds', toValue(params), keyArgs] as const
}

export function getV2SettlementsSettlementIdRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SettlementsSettlementIdRefundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .settlements(toValue(params))
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsSettlementIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsSettlementIdRefundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SettlementsSettlementIdRefundsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .settlements(toValue(params))
          .refunds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdChargebacksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/chargebacks', toValue(params), keyArgs] as const
}

export function getV2SettlementsSettlementIdChargebacksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SettlementsSettlementIdChargebacksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .settlements(toValue(params))
        .chargebacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SettlementsSettlementIdChargebacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SettlementsSettlementIdChargebacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2SettlementsSettlementIdChargebacksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .settlements(toValue(params))
          .chargebacks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InvoicesQueryKey(options?: Parameters<typeof client.v2.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoices', keyArgs] as const
}

export function getV2InvoicesQueryOptions(options?: Parameters<typeof client.v2.invoices.get>[0]) {
  return {
    queryKey: getV2InvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getV2InvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.invoices.get({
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

export function getV2InvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
) {
  return ['v2', '/v2/invoices/{invoiceId}', toValue(params)] as const
}

export function getV2InvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InvoicesInvoiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2InvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2InvoicesInvoiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PermissionsQueryKey() {
  return ['v2', '/v2/permissions'] as const
}

export function getV2PermissionsQueryOptions(
  options?: Parameters<typeof client.v2.permissions.get>[0],
) {
  return {
    queryKey: getV2PermissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Permissions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PermissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.permissions.get({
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

export function getV2PermissionsPermissionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/permissions/{permissionId}', toValue(params), keyArgs] as const
}

export function getV2PermissionsPermissionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PermissionsPermissionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .permissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.permissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PermissionsPermissionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PermissionsPermissionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .permissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2OrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/organizations/{organizationId}', toValue(params), keyArgs] as const
}

export function getV2OrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2OrganizationsOrganizationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2OrganizationsOrganizationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2OrganizationsMeQueryKey() {
  return ['v2', '/v2/organizations/me'] as const
}

export function getV2OrganizationsMeQueryOptions(
  options?: Parameters<typeof client.v2.organizations.me.get>[0],
) {
  return {
    queryKey: getV2OrganizationsMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.organizations.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrganizationsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.organizations.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrganizationsMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OrganizationsMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.organizations.me.get({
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

export function getV2OrganizationsMePartnerQueryKey() {
  return ['v2', '/v2/organizations/me/partner'] as const
}

export function getV2OrganizationsMePartnerQueryOptions(
  options?: Parameters<typeof client.v2.organizations.me.partner.get>[0],
) {
  return {
    queryKey: getV2OrganizationsMePartnerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.organizations.me.partner.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrganizationsMePartner<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrganizationsMePartnerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.partner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OrganizationsMePartnerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.organizations.me.partner.get({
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

export function getV2ProfilesQueryKey(options?: Parameters<typeof client.v2.profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/profiles', keyArgs] as const
}

export function getV2ProfilesQueryOptions(options?: Parameters<typeof client.v2.profiles.get>[0]) {
  return {
    queryKey: getV2ProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.profiles.get({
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

export function getPostV2ProfilesMutationKey() {
  return ['v2', '/v2/profiles', 'POST'] as const
}

export function getPostV2ProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.profiles.post>[0]
      options?: Parameters<typeof client.v2.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.profiles.post>[0]
            options?: Parameters<typeof client.v2.profiles.post>[1]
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
  const mutationDefaults = getPostV2ProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ProfilesProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/profiles/{profileId}', toValue(params), keyArgs] as const
}

export function getV2ProfilesProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ProfilesProfileIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ProfilesProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ProfilesProfileIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2ProfilesProfileIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}', 'DELETE'] as const
}

export function getDeleteV2ProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.profiles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.profiles>['delete']>[1]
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
  const mutationDefaults = getDeleteV2ProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2ProfilesProfileIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}', 'PATCH'] as const
}

export function getPatchV2ProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.profiles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.profiles>['patch']>[1]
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
  const mutationDefaults = getPatchV2ProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2ProfilesMeQueryKey() {
  return ['v2', '/v2/profiles/me'] as const
}

export function getV2ProfilesMeQueryOptions(
  options?: Parameters<typeof client.v2.profiles.me.get>[0],
) {
  return {
    queryKey: getV2ProfilesMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.profiles.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ProfilesMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ProfilesMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ProfilesMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.profiles.me.get({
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

export function getV2OnboardingMeQueryKey() {
  return ['v2', '/v2/onboarding/me'] as const
}

export function getV2OnboardingMeQueryOptions(
  options?: Parameters<typeof client.v2.onboarding.me.get>[0],
) {
  return {
    queryKey: getV2OnboardingMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.onboarding.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OnboardingMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
          ReturnType<typeof getV2OnboardingMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.onboarding.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OnboardingMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.onboarding.me.get({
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

export function getPostV2OnboardingMeMutationKey() {
  return ['v2', '/v2/onboarding/me', 'POST'] as const
}

export function getPostV2OnboardingMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onboarding.me.post>[0]
      options?: Parameters<typeof client.v2.onboarding.me.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnboardingMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onboarding.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnboardingMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onboarding.me.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onboarding.me.post>[0]
            options?: Parameters<typeof client.v2.onboarding.me.post>[1]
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
  const mutationDefaults = getPostV2OnboardingMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CapabilitiesQueryKey() {
  return ['v2', '/v2/capabilities'] as const
}

export function getV2CapabilitiesQueryOptions(
  options?: Parameters<typeof client.v2.capabilities.get>[0],
) {
  return {
    queryKey: getV2CapabilitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Capabilities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CapabilitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.capabilities.get({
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

export function getV2ClientsQueryKey(options?: Parameters<typeof client.v2.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/clients', keyArgs] as const
}

export function getV2ClientsQueryOptions(options?: Parameters<typeof client.v2.clients.get>[0]) {
  return {
    queryKey: getV2ClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.clients.get({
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

export function getV2ClientsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/clients/{organizationId}', toValue(params), keyArgs] as const
}

export function getV2ClientsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ClientsOrganizationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .clients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ClientsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ClientsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ClientsOrganizationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ClientLinksMutationKey() {
  return ['v2', '/v2/client-links', 'POST'] as const
}

export function getPostV2ClientLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['client-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['client-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['client-links']['post']>[0]
      options?: Parameters<(typeof client.v2)['client-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ClientLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['client-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ClientLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['client-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['client-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['client-links']['post']>[0]
            options?: Parameters<(typeof client.v2)['client-links']['post']>[1]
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
  const mutationDefaults = getPostV2ClientLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks', keyArgs] as const
}

export function getV2WebhooksQueryOptions(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return {
    queryKey: getV2WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.webhooks.get({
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

export function getPostV2WebhooksMutationKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function getPostV2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options?: Parameters<typeof client.v2.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.webhooks.post>[0]
            options?: Parameters<typeof client.v2.webhooks.post>[1]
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
  const mutationDefaults = getPostV2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks/{webhookId}', toValue(params), keyArgs] as const
}

export function getV2WebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WebhooksWebhookIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WebhooksWebhookIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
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
  const mutationDefaults = getPatchV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2WebhooksWebhookIdPingMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}/ping', 'POST'] as const
}

export function getPostV2WebhooksWebhookIdPingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['ping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['ping']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['ping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksWebhookIdPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(toValue(params)).ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WebhooksWebhookIdPing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['ping']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['ping']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['ping']['post']>[1]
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
  const mutationDefaults = getPostV2WebhooksWebhookIdPingMutationOptions<TError, TOnMutateResult>(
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

export function getV2EventsWebhookEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/{webhookEventId}', toValue(params), keyArgs] as const
}

export function getV2EventsWebhookEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EventsWebhookEventIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsWebhookEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EventsWebhookEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EventsWebhookEventIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ConnectBalanceTransfersQueryKey(
  options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/connect/balance-transfers', keyArgs] as const
}

export function getV2ConnectBalanceTransfersQueryOptions(
  options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0],
) {
  return {
    queryKey: getV2ConnectBalanceTransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.connect['balance-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ConnectBalanceTransfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ConnectBalanceTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ConnectBalanceTransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.connect['balance-transfers'].get({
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

export function getPostV2ConnectBalanceTransfersMutationKey() {
  return ['v2', '/v2/connect/balance-transfers', 'POST'] as const
}

export function getPostV2ConnectBalanceTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.connect)['balance-transfers']['post']>[0]
      options?: Parameters<(typeof client.v2.connect)['balance-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ConnectBalanceTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.connect['balance-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ConnectBalanceTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.connect)['balance-transfers']['post']>[0]
            options?: Parameters<(typeof client.v2.connect)['balance-transfers']['post']>[1]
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
  const mutationDefaults = getPostV2ConnectBalanceTransfersMutationOptions<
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

export function getV2ConnectBalanceTransfersBalanceTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.connect)['balance-transfers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/connect/balance-transfers/{balanceTransferId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2ConnectBalanceTransfersBalanceTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.connect)['balance-transfers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2ConnectBalanceTransfersBalanceTransferIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.connect['balance-transfers'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ConnectBalanceTransfersBalanceTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.connect)['balance-transfers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ConnectBalanceTransfersBalanceTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2ConnectBalanceTransfersBalanceTransferIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.connect['balance-transfers'](toValue(params)).get({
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

export function getV2PaymentsQueryKey(options?: Parameters<typeof client.v2.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments', keyArgs] as const
}

export function getV2PaymentsQueryOptions(options?: Parameters<typeof client.v2.payments.get>[0]) {
  return {
    queryKey: getV2PaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payments.get({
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

export function getPostV2PaymentsMutationKey() {
  return ['v2', '/v2/payments', 'POST'] as const
}

export function getPostV2PaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.payments.post>[0]
      options?: Parameters<typeof client.v2.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.payments.post>[0]
            options?: Parameters<typeof client.v2.payments.post>[1]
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
  const mutationDefaults = getPostV2PaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2PaymentsPaymentIdMutationKey() {
  return ['v2', '/v2/payments/{paymentId}', 'DELETE'] as const
}

export function getDeleteV2PaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['delete']>[1]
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
  const mutationDefaults = getDeleteV2PaymentsPaymentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2PaymentsPaymentIdMutationKey() {
  return ['v2', '/v2/payments/{paymentId}', 'PATCH'] as const
}

export function getPatchV2PaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2PaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['patch']>[1]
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
  const mutationDefaults = getPatchV2PaymentsPaymentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2PaymentsPaymentIdReleaseAuthorizationMutationKey() {
  return ['v2', '/v2/payments/{paymentId}/release-authorization', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdReleaseAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments>['release-authorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['release-authorization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['release-authorization']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.payments>['release-authorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdReleaseAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        ['release-authorization'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdReleaseAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments>['release-authorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.payments>['release-authorization']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.payments>['release-authorization']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments>['release-authorization']['post']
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
  const mutationDefaults = getPostV2PaymentsPaymentIdReleaseAuthorizationMutationOptions<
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

export function getV2UnmatchedCreditTransfersQueryKey(
  options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/unmatched-credit-transfers', keyArgs] as const
}

export function getV2UnmatchedCreditTransfersQueryOptions(
  options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0],
) {
  return {
    queryKey: getV2UnmatchedCreditTransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2UnmatchedCreditTransfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UnmatchedCreditTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2UnmatchedCreditTransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['unmatched-credit-transfers'].get({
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

export function getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>,
) {
  return [
    'v2',
    '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}',
    toValue(params),
  ] as const
}

export function getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2UnmatchedCreditTransfersUnmatchedCreditTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['unmatched-credit-transfers'](toValue(params)).get({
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

export function getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchMutationKey() {
  return ['v2', '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}/match', 'POST'] as const
}

export function getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'](
        toValue(params),
      ).match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['match']['post']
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
    getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchMutationOptions<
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

export function getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnMutationKey() {
  return [
    'v2',
    '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}/return',
    'POST',
  ] as const
}

export function getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'](
        toValue(params),
      ).return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['return']['post']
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
    getPostV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnMutationOptions<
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

export function getPostV2SessionsMutationKey() {
  return ['v2', '/v2/sessions', 'POST'] as const
}

export function getPostV2SessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.sessions.post>[0]
      options?: Parameters<typeof client.v2.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Sessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.sessions.post>[0]
            options?: Parameters<typeof client.v2.sessions.post>[1]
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
  const mutationDefaults = getPostV2SessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SessionsSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sessions>[0]>,
) {
  return ['v2', '/v2/sessions/{sessionId}', toValue(params)] as const
}

export function getV2SessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SessionsSessionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SessionsSessionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2MethodsQueryKey(options?: Parameters<typeof client.v2.methods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods', keyArgs] as const
}

export function getV2MethodsQueryOptions(options?: Parameters<typeof client.v2.methods.get>[0]) {
  return {
    queryKey: getV2MethodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Methods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
          ReturnType<typeof getV2MethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2MethodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.methods.get({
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

export function getV2MethodsAllQueryKey(options?: Parameters<typeof client.v2.methods.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods/all', keyArgs] as const
}

export function getV2MethodsAllQueryOptions(
  options?: Parameters<typeof client.v2.methods.all.get>[0],
) {
  return {
    queryKey: getV2MethodsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.methods.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2MethodsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
          ReturnType<typeof getV2MethodsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2MethodsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.methods.all.get({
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

export function getV2MethodsMethodIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.methods>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods/{methodId}', toValue(params), keyArgs] as const
}

export function getV2MethodsMethodIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.methods>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MethodsMethodIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .methods(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MethodsMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.methods>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MethodsMethodIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MethodsMethodIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .methods(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ProfilesProfileIdMethodsMethodIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}/methods/{methodId}', 'POST'] as const
}

export function getPostV2ProfilesProfileIdMethodsMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProfilesProfileIdMethodsMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .profiles(toValue(params))
        .methods(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProfilesProfileIdMethodsMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']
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
  const mutationDefaults = getPostV2ProfilesProfileIdMethodsMethodIdMutationOptions<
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

export function getDeleteV2ProfilesProfileIdMethodsMethodIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}/methods/{methodId}', 'DELETE'] as const
}

export function getDeleteV2ProfilesProfileIdMethodsMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProfilesProfileIdMethodsMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .profiles(toValue(params))
        .methods(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProfilesProfileIdMethodsMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['delete']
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
  const mutationDefaults = getDeleteV2ProfilesProfileIdMethodsMethodIdMutationOptions<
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

export function getPostV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}/methods/{methodId}/issuers/{issuerId}', 'POST'] as const
}

export function getPostV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .profiles(toValue(params))
        .methods(toValue(params2))
        .issuers(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
              >['post']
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
  const mutationDefaults = getPostV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationOptions<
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

export function getDeleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationKey() {
  return ['v2', '/v2/profiles/{profileId}/methods/{methodId}/issuers/{issuerId}', 'DELETE'] as const
}

export function getDeleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .profiles(toValue(params))
        .methods(toValue(params2))
        .issuers(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.profiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']
              >['delete']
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
    getDeleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdMutationOptions<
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

export function getV2PaymentsPaymentIdRefundsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/refunds', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdRefundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdRefundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdRefundsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .refunds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2PaymentsPaymentIdRefundsMutationKey() {
  return ['v2', '/v2/payments/{paymentId}/refunds', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(toValue(params)).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments>['refunds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['post']>[1]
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
  const mutationDefaults = getPostV2PaymentsPaymentIdRefundsMutationOptions<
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

export function getV2PaymentsPaymentIdRefundsRefundIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payments/{paymentId}/refunds/{refundId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2PaymentsPaymentIdRefundsRefundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentsPaymentIdRefundsRefundIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .refunds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdRefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdRefundsRefundIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentsPaymentIdRefundsRefundIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .refunds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2PaymentsPaymentIdRefundsRefundIdMutationKey() {
  return ['v2', '/v2/payments/{paymentId}/refunds/{refundId}', 'DELETE'] as const
}

export function getDeleteV2PaymentsPaymentIdRefundsRefundIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PaymentsPaymentIdRefundsRefundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .refunds(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PaymentsPaymentIdRefundsRefundId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['delete']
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
  const mutationDefaults = getDeleteV2PaymentsPaymentIdRefundsRefundIdMutationOptions<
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

export function getV2RefundsQueryKey(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/refunds', keyArgs] as const
}

export function getV2RefundsQueryOptions(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  return {
    queryKey: getV2RefundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
          ReturnType<typeof getV2RefundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2RefundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.refunds.get({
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

export function getV2PaymentsPaymentIdChargebacksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/chargebacks', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdChargebacksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdChargebacksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .chargebacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdChargebacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdChargebacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdChargebacksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .chargebacks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payments/{paymentId}/chargebacks/{chargebackId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2PaymentsPaymentIdChargebacksChargebackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .chargebacks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdChargebacksChargebackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .chargebacks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ChargebacksQueryKey(
  options?: Parameters<typeof client.v2.chargebacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/chargebacks', keyArgs] as const
}

export function getV2ChargebacksQueryOptions(
  options?: Parameters<typeof client.v2.chargebacks.get>[0],
) {
  return {
    queryKey: getV2ChargebacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.chargebacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Chargebacks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chargebacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ChargebacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.chargebacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ChargebacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.chargebacks.get({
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

export function getV2PaymentsPaymentIdCapturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/captures', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdCapturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdCapturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .captures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdCapturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdCapturesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .captures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2PaymentsPaymentIdCapturesMutationKey() {
  return ['v2', '/v2/payments/{paymentId}/captures', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdCapturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['captures']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdCapturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(toValue(params)).captures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdCaptures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments>['captures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['post']>[1]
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
  const mutationDefaults = getPostV2PaymentsPaymentIdCapturesMutationOptions<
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

export function getV2PaymentsPaymentIdCapturesCaptureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['captures']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payments/{paymentId}/captures/{captureId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2PaymentsPaymentIdCapturesCaptureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['captures']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentsPaymentIdCapturesCaptureIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .captures(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdCapturesCaptureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['captures']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdCapturesCaptureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentsPaymentIdCapturesCaptureIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .captures(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2WalletsApplepaySessionsMutationKey() {
  return ['v2', '/v2/wallets/applepay/sessions', 'POST'] as const
}

export function getPostV2WalletsApplepaySessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.wallets.applepay.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.wallets.applepay.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.wallets.applepay.sessions.post>[0]
      options?: Parameters<typeof client.v2.wallets.applepay.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WalletsApplepaySessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.wallets.applepay.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WalletsApplepaySessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.wallets.applepay.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.applepay.sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.wallets.applepay.sessions.post>[0]
            options?: Parameters<typeof client.v2.wallets.applepay.sessions.post>[1]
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
  const mutationDefaults = getPostV2WalletsApplepaySessionsMutationOptions<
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

export function getV2PaymentLinksQueryKey(
  options?: Parameters<(typeof client.v2)['payment-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-links', keyArgs] as const
}

export function getV2PaymentLinksQueryOptions(
  options?: Parameters<(typeof client.v2)['payment-links']['get']>[0],
) {
  return {
    queryKey: getV2PaymentLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-links'].get({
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

export function getPostV2PaymentLinksMutationKey() {
  return ['v2', '/v2/payment-links', 'POST'] as const
}

export function getPostV2PaymentLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['payment-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['payment-links']['post']>[0]
      options?: Parameters<(typeof client.v2)['payment-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['payment-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['payment-links']['post']>[0]
            options?: Parameters<(typeof client.v2)['payment-links']['post']>[1]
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
  const mutationDefaults = getPostV2PaymentLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentLinksPaymentLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-links/{paymentLinkId}', toValue(params), keyArgs] as const
}

export function getV2PaymentLinksPaymentLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentLinksPaymentLinkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-links'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentLinksPaymentLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentLinksPaymentLinkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentLinksPaymentLinkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-links'](toValue(params)).get({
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

export function getDeleteV2PaymentLinksPaymentLinkIdMutationKey() {
  return ['v2', '/v2/payment-links/{paymentLinkId}', 'DELETE'] as const
}

export function getDeleteV2PaymentLinksPaymentLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-links']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PaymentLinksPaymentLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-links'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['payment-links']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['delete']>[1]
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
  const mutationDefaults = getDeleteV2PaymentLinksPaymentLinkIdMutationOptions<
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

export function getPatchV2PaymentLinksPaymentLinkIdMutationKey() {
  return ['v2', '/v2/payment-links/{paymentLinkId}', 'PATCH'] as const
}

export function getPatchV2PaymentLinksPaymentLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-links']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2PaymentLinksPaymentLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-links'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['payment-links']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['patch']>[1]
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
  const mutationDefaults = getPatchV2PaymentLinksPaymentLinkIdMutationOptions<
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

export function getV2PaymentLinksPaymentLinkIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-links/{paymentLinkId}/payments', toValue(params), keyArgs] as const
}

export function getV2PaymentLinksPaymentLinkIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentLinksPaymentLinkIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-links'](toValue(params)).payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentLinksPaymentLinkIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-links']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentLinksPaymentLinkIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentLinksPaymentLinkIdPaymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-links'](toValue(params)).payments.get({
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

export function getV2TerminalsQueryKey(options?: Parameters<typeof client.v2.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals', keyArgs] as const
}

export function getV2TerminalsQueryOptions(
  options?: Parameters<typeof client.v2.terminals.get>[0],
) {
  return {
    queryKey: getV2TerminalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Terminals<
  TData = Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TerminalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TerminalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.terminals.get({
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

export function getV2TerminalsTerminalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals/{terminalId}', toValue(params), keyArgs] as const
}

export function getV2TerminalsTerminalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TerminalsTerminalIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .terminals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TerminalsTerminalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TerminalsTerminalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TerminalsTerminalIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .terminals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TerminalsPairingCodesQueryKey(
  options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals/pairing-codes', keyArgs] as const
}

export function getV2TerminalsPairingCodesQueryOptions(
  options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0],
) {
  return {
    queryKey: getV2TerminalsPairingCodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.terminals['pairing-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2TerminalsPairingCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TerminalsPairingCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TerminalsPairingCodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.terminals['pairing-codes'].get({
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

export function getPostV2TerminalsPairingCodesMutationKey() {
  return ['v2', '/v2/terminals/pairing-codes', 'POST'] as const
}

export function getPostV2TerminalsPairingCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.terminals)['pairing-codes']['post']>[0]
      options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsPairingCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals['pairing-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsPairingCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.terminals)['pairing-codes']['post']>[0]
            options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['post']>[1]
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
  const mutationDefaults = getPostV2TerminalsPairingCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TerminalsPairingCodesPairingCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals/pairing-codes/{pairingCodeId}', toValue(params), keyArgs] as const
}

export function getV2TerminalsPairingCodesPairingCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TerminalsPairingCodesPairingCodeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.terminals['pairing-codes'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2TerminalsPairingCodesPairingCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TerminalsPairingCodesPairingCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2TerminalsPairingCodesPairingCodeIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.terminals['pairing-codes'](toValue(params)).get({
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

export function getDeleteV2TerminalsPairingCodesPairingCodeIdMutationKey() {
  return ['v2', '/v2/terminals/pairing-codes/{pairingCodeId}', 'DELETE'] as const
}

export function getDeleteV2TerminalsPairingCodesPairingCodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2TerminalsPairingCodesPairingCodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals['pairing-codes'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2TerminalsPairingCodesPairingCodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']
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
  const mutationDefaults = getDeleteV2TerminalsPairingCodesPairingCodeIdMutationOptions<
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

export function getV2PaymentsPaymentIdDisputesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/disputes', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdDisputesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdDisputesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .disputes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdDisputes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdDisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdDisputesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .disputes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DisputesQueryKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function getV2DisputesQueryOptions(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  return {
    queryKey: getV2DisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.disputes.get({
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

export function getV2DisputesDisputeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{disputeId}', toValue(params), keyArgs] as const
}

export function getV2DisputesDisputeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DisputesDisputeIdDefensesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{disputeId}/defenses', toValue(params), keyArgs] as const
}

export function getV2DisputesDisputeIdDefensesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeIdDefensesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .defenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DisputesDisputeIdDefenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdDefensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeIdDefensesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .defenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2DisputesDisputeIdDefensesMutationKey() {
  return ['v2', '/v2/disputes/{disputeId}/defenses', 'POST'] as const
}

export function getPostV2DisputesDisputeIdDefensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisputesDisputeIdDefensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.disputes(toValue(params)).defenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DisputesDisputeIdDefenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['post']>[1]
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
  const mutationDefaults = getPostV2DisputesDisputeIdDefensesMutationOptions<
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

export function getPostV2DisputesDisputeIdResolutionsMutationKey() {
  return ['v2', '/v2/disputes/{disputeId}/resolutions', 'POST'] as const
}

export function getPostV2DisputesDisputeIdResolutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['resolutions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['resolutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.disputes>['resolutions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.disputes>['resolutions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisputesDisputeIdResolutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .resolutions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DisputesDisputeIdResolutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['resolutions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['resolutions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.disputes>['resolutions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.disputes>['resolutions']['post']>[1]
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
  const mutationDefaults = getPostV2DisputesDisputeIdResolutionsMutationOptions<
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

export function getV2DisputesDisputeIdDefensesDefenseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/disputes/{disputeId}/defenses/{defenseId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2DisputesDisputeIdDefensesDefenseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2DisputesDisputeIdDefensesDefenseIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .defenses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DisputesDisputeIdDefensesDefenseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdDefensesDefenseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DisputesDisputeIdDefensesDefenseIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .defenses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FilesQueryKey(options?: Parameters<typeof client.v2.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/files', keyArgs] as const
}

export function getV2FilesQueryOptions(options?: Parameters<typeof client.v2.files.get>[0]) {
  return {
    queryKey: getV2FilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
          ReturnType<typeof getV2FilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2FilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.files.get({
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

export function getPostV2FilesMutationKey() {
  return ['v2', '/v2/files', 'POST'] as const
}

export function getPostV2FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.files.post>[0]
      options?: Parameters<typeof client.v2.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.files.post>[0]
            options?: Parameters<typeof client.v2.files.post>[1]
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
  const mutationDefaults = getPostV2FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2FilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.files>[0]>,
) {
  return ['v2', '/v2/files/{fileId}', toValue(params)] as const
}

export function getV2FilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FilesFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FilesFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FilesFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdRoutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/routes', toValue(params), keyArgs] as const
}

export function getV2PaymentsPaymentIdRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdRoutesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdRoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdRoutesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .routes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2PaymentsPaymentIdRoutesMutationKey() {
  return ['v2', '/v2/payments/{paymentId}/routes', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(toValue(params)).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments>['routes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['post']>[1]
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
  const mutationDefaults = getPostV2PaymentsPaymentIdRoutesMutationOptions<TError, TOnMutateResult>(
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

export function getV2PaymentsPaymentIdRoutesRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['routes']>[0]>,
) {
  return [
    'v2',
    '/v2/payments/{paymentId}/routes/{routeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2PaymentsPaymentIdRoutesRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['routes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdRoutesRouteIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .routes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentIdRoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.payments>['routes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdRoutesRouteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdRoutesRouteIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .routes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersQueryKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function getV2CustomersQueryOptions(
  options?: Parameters<typeof client.v2.customers.get>[0],
) {
  return {
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.get({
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

export function getPostV2CustomersMutationKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function getPostV2CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.customers.post>[0]
            options?: Parameters<typeof client.v2.customers.post>[1]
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
  const mutationDefaults = getPostV2CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}', toValue(params), keyArgs] as const
}

export function getV2CustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'PATCH'] as const
}

export function getPatchV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['patch']>[1]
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
  const mutationDefaults = getPatchV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2CustomersCustomerIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/payments', toValue(params), keyArgs] as const
}

export function getV2CustomersCustomerIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdPaymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2CustomersCustomerIdPaymentsMutationKey() {
  return ['v2', '/v2/customers/{customerId}/payments', 'POST'] as const
}

export function getPostV2CustomersCustomerIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['payments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['payments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['post']>[1]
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
  const mutationDefaults = getPostV2CustomersCustomerIdPaymentsMutationOptions<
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

export function getV2CustomersCustomerIdMandatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/mandates', toValue(params), keyArgs] as const
}

export function getV2CustomersCustomerIdMandatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdMandatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .mandates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdMandates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdMandatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdMandatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .mandates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2CustomersCustomerIdMandatesMutationKey() {
  return ['v2', '/v2/customers/{customerId}/mandates', 'POST'] as const
}

export function getPostV2CustomersCustomerIdMandatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['mandates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdMandatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .mandates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdMandates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['mandates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['post']>[1]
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
  const mutationDefaults = getPostV2CustomersCustomerIdMandatesMutationOptions<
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

export function getV2CustomersCustomerIdMandatesMandateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/mandates/{mandateId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdMandatesMandateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdMandatesMandateIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .mandates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdMandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdMandatesMandateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdMandatesMandateIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .mandates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2CustomersCustomerIdMandatesMandateIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}/mandates/{mandateId}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdMandatesMandateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdMandatesMandateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .mandates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdMandatesMandateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdMandatesMandateIdMutationOptions<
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

export function getV2CustomersCustomerIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/subscriptions', toValue(params), keyArgs] as const
}

export function getV2CustomersCustomerIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2CustomersCustomerIdSubscriptionsMutationKey() {
  return ['v2', '/v2/customers/{customerId}/subscriptions', 'POST'] as const
}

export function getPostV2CustomersCustomerIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['post']>[1]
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
  const mutationDefaults = getPostV2CustomersCustomerIdSubscriptionsMutationOptions<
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

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .subscriptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getPatchV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function getPatchV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CustomersCustomerIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['patch']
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
  const mutationDefaults = getPatchV2CustomersCustomerIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getV2SubscriptionsQueryKey(
  options?: Parameters<typeof client.v2.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/subscriptions', keyArgs] as const
}

export function getV2SubscriptionsQueryOptions(
  options?: Parameters<typeof client.v2.subscriptions.get>[0],
) {
  return {
    queryKey: getV2SubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Subscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.subscriptions.get({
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

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/subscriptions/{subscriptionId}/payments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .subscriptions(toValue(params2))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.customers>['subscriptions']
                >['payments']['get']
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
                  ReturnType<typeof client.v2.customers>['subscriptions']
                >['payments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .subscriptions(toValue(params2))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SalesInvoicesQueryKey(
  options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sales-invoices', keyArgs] as const
}

export function getV2SalesInvoicesQueryOptions(
  options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0],
) {
  return {
    queryKey: getV2SalesInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['sales-invoices'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SalesInvoices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SalesInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SalesInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['sales-invoices'].get({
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

export function getPostV2SalesInvoicesMutationKey() {
  return ['v2', '/v2/sales-invoices', 'POST'] as const
}

export function getPostV2SalesInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['sales-invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['sales-invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['sales-invoices']['post']>[0]
      options?: Parameters<(typeof client.v2)['sales-invoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SalesInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['sales-invoices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SalesInvoices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['sales-invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['sales-invoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['sales-invoices']['post']>[0]
            options?: Parameters<(typeof client.v2)['sales-invoices']['post']>[1]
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
  const mutationDefaults = getPostV2SalesInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SalesInvoicesSalesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sales-invoices/{salesInvoiceId}', toValue(params), keyArgs] as const
}

export function getV2SalesInvoicesSalesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SalesInvoicesSalesInvoiceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['sales-invoices'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SalesInvoicesSalesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SalesInvoicesSalesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SalesInvoicesSalesInvoiceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['sales-invoices'](toValue(params)).get({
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

export function getDeleteV2SalesInvoicesSalesInvoiceIdMutationKey() {
  return ['v2', '/v2/sales-invoices/{salesInvoiceId}', 'DELETE'] as const
}

export function getDeleteV2SalesInvoicesSalesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SalesInvoicesSalesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['sales-invoices'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SalesInvoicesSalesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['delete']>[1]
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
  const mutationDefaults = getDeleteV2SalesInvoicesSalesInvoiceIdMutationOptions<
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

export function getPatchV2SalesInvoicesSalesInvoiceIdMutationKey() {
  return ['v2', '/v2/sales-invoices/{salesInvoiceId}', 'PATCH'] as const
}

export function getPatchV2SalesInvoicesSalesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SalesInvoicesSalesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['sales-invoices'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SalesInvoicesSalesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['sales-invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['patch']>[1]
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
  const mutationDefaults = getPatchV2SalesInvoicesSalesInvoiceIdMutationOptions<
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

export function getV2BusinessAccountsAccountsQueryKey(
  options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/business-accounts/accounts', keyArgs] as const
}

export function getV2BusinessAccountsAccountsQueryOptions(
  options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0],
) {
  return {
    queryKey: getV2BusinessAccountsAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts'].accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BusinessAccountsAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts'].accounts.get({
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

export function getPostV2BusinessAccountsAccountsMutationKey() {
  return ['v2', '/v2/business-accounts/accounts', 'POST'] as const
}

export function getPostV2BusinessAccountsAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['business-accounts']['accounts']['post']>[0]
      options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BusinessAccountsAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['business-accounts'].accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BusinessAccountsAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['business-accounts']['accounts']['post']>[0]
            options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['post']>[1]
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
  const mutationDefaults = getPostV2BusinessAccountsAccountsMutationOptions<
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

export function getV2BusinessAccountsAccountsBusinessAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/accounts/{businessAccountId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2BusinessAccountsAccountsBusinessAccountIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsAccountsBusinessAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BusinessAccountsAccountsBusinessAccountIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/accounts/{businessAccountId}/transactions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsAccountsBusinessAccountIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['business-accounts']['accounts']
                >['transactions']['get']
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
                  (typeof client.v2)['business-accounts']['accounts']
                >['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/accounts/{businessAccountId}/transactions/{transactionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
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
                  ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']
          .accounts(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2BusinessAccountsTransfersMutationKey() {
  return ['v2', '/v2/business-accounts/transfers', 'POST'] as const
}

export function getPostV2BusinessAccountsTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['business-accounts']['transfers']['post']>[0]
      options: Parameters<(typeof client.v2)['business-accounts']['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BusinessAccountsTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['business-accounts'].transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BusinessAccountsTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['business-accounts']['transfers']['post']>[0]
            options: Parameters<(typeof client.v2)['business-accounts']['transfers']['post']>[1]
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
  const mutationDefaults = getPostV2BusinessAccountsTransfersMutationOptions<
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

export function getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['transfers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/transfers/{businessAccountsTransferId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['transfers']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']
        .transfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsTransfersBusinessAccountsTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['business-accounts']['transfers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']
          .transfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2BusinessAccountsPayeeVerificationsMutationKey() {
  return ['v2', '/v2/business-accounts/payee-verifications', 'POST'] as const
}

export function getPostV2BusinessAccountsPayeeVerificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['business-accounts']['payee-verifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['payee-verifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['business-accounts']['payee-verifications']['post']>[0]
      options?: Parameters<
        (typeof client.v2)['business-accounts']['payee-verifications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BusinessAccountsPayeeVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['business-accounts']['payee-verifications'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BusinessAccountsPayeeVerifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['business-accounts']['payee-verifications']['post']>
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
              ReturnType<(typeof client.v2)['business-accounts']['payee-verifications']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v2)['business-accounts']['payee-verifications']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2)['business-accounts']['payee-verifications']['post']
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
  const mutationDefaults = getPostV2BusinessAccountsPayeeVerificationsMutationOptions<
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

export function getV2BusinessAccountsDraftTransfersQueryKey(
  options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/business-accounts/draft-transfers', keyArgs] as const
}

export function getV2BusinessAccountsDraftTransfersQueryOptions(
  options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['get']>[0],
) {
  return {
    queryKey: getV2BusinessAccountsDraftTransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']['draft-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsDraftTransfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsDraftTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BusinessAccountsDraftTransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']['draft-transfers'].get({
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

export function getPostV2BusinessAccountsDraftTransfersMutationKey() {
  return ['v2', '/v2/business-accounts/draft-transfers', 'POST'] as const
}

export function getPostV2BusinessAccountsDraftTransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['post']>[0]
      options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BusinessAccountsDraftTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['business-accounts']['draft-transfers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BusinessAccountsDraftTransfers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['post']>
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
            Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['post']>[0]
            options?: Parameters<
              (typeof client.v2)['business-accounts']['draft-transfers']['post']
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
  const mutationDefaults = getPostV2BusinessAccountsDraftTransfersMutationOptions<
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

export function getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/draft-transfers/{draftTransferId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsDraftTransfersDraftTransferIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['business-accounts']
        ['draft-transfers'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BusinessAccountsDraftTransfersDraftTransferId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['business-accounts']
          ['draft-transfers'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2BusinessAccountsDraftTransfersDraftTransferIdMutationKey() {
  return ['v2', '/v2/business-accounts/draft-transfers/{draftTransferId}', 'DELETE'] as const
}

export function getDeleteV2BusinessAccountsDraftTransfersDraftTransferIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BusinessAccountsDraftTransfersDraftTransferIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['business-accounts']
        ['draft-transfers'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2BusinessAccountsDraftTransfersDraftTransferId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['delete']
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
  const mutationDefaults = getDeleteV2BusinessAccountsDraftTransfersDraftTransferIdMutationOptions<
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

export function getV2PayoutsQueryKey(options?: Parameters<typeof client.v2.payouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payouts', keyArgs] as const
}

export function getV2PayoutsQueryOptions(options?: Parameters<typeof client.v2.payouts.get>[0]) {
  return {
    queryKey: getV2PayoutsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Payouts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PayoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PayoutsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payouts.get({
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

export function getPostV2PayoutsMutationKey() {
  return ['v2', '/v2/payouts', 'POST'] as const
}

export function getPostV2PayoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payouts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.payouts.post>[0]
      options?: Parameters<typeof client.v2.payouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PayoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Payouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payouts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.payouts.post>[0]
            options?: Parameters<typeof client.v2.payouts.post>[1]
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
  const mutationDefaults = getPostV2PayoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PayoutsPayoutIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payouts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payouts/{payoutId}', toValue(params), keyArgs] as const
}

export function getV2PayoutsPayoutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payouts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PayoutsPayoutIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PayoutsPayoutIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PayoutsPayoutIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2PayoutsPayoutIdMutationKey() {
  return ['v2', '/v2/payouts/{payoutId}', 'DELETE'] as const
}

export function getDeleteV2PayoutsPayoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payouts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.payouts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payouts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PayoutsPayoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payouts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PayoutsPayoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payouts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.payouts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.payouts>['delete']>[1]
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
  const mutationDefaults = getDeleteV2PayoutsPayoutIdMutationOptions<TError, TOnMutateResult>(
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
