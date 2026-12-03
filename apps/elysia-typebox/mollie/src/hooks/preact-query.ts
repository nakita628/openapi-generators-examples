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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.tokens.post>[0]
          options: Parameters<typeof client.oauth2.tokens.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.tokens.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.tokens.delete>[0]
          options: Parameters<typeof client.oauth2.tokens.delete>[1]
        },
        TOnMutateResult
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

export function getV2BalancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.balances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2BalancesQueryKey>
  >({
    queryKey: getV2BalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Balances<
  TData = Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2BalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Balances<
  TData = Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.balances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2BalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2BalancesBalanceIdQueryKey(
  params: Parameters<typeof client.v2.balances>[0],
  options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}', params, keyArgs] as const
}

export function getV2BalancesBalanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BalancesBalanceIdQueryKey>
  >({
    queryKey: getV2BalancesBalanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .balances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.balances>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdQueryKey>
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
      ...getV2BalancesBalanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BalancesBalanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.balances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BalancesBalanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BalancesPrimaryQueryKey() {
  return ['v2', '/v2/balances/primary'] as const
}

export function getV2BalancesPrimaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.primary.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.balances.primary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.balances.primary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2BalancesPrimaryQueryKey>
  >({
    queryKey: getV2BalancesPrimaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.balances.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesPrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2BalancesPrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2BalancesPrimary<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.balances.primary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.balances.primary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesPrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.balances.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2BalancesPrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2BalancesBalanceIdReportQueryKey(
  params: Parameters<typeof client.v2.balances>[0],
  options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}/report', params, keyArgs] as const
}

export function getV2BalancesBalanceIdReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BalancesBalanceIdReportQueryKey>
  >({
    queryKey: getV2BalancesBalanceIdReportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .balances(params)
        .report.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.balances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdReportQueryKey>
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
      ...getV2BalancesBalanceIdReportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BalancesBalanceIdReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.balances>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BalancesBalanceIdReportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BalancesBalanceIdTransactionsQueryKey(
  params: Parameters<typeof client.v2.balances>[0],
  options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/balances/{balanceId}/transactions', params, keyArgs] as const
}

export function getV2BalancesBalanceIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BalancesBalanceIdTransactionsQueryKey>
  >({
    queryKey: getV2BalancesBalanceIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .balances(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.balances>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdTransactionsQueryKey>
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
      ...getV2BalancesBalanceIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BalancesBalanceIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.balances>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.balances>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BalancesBalanceIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.balances>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BalancesBalanceIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.reports.post>[0]
          options?: Parameters<typeof client.v2.reports.post>[1]
        },
        TOnMutateResult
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

export function getV2ReportsReportIdQueryKey(params: Parameters<typeof client.v2.reports>[0]) {
  return ['v2', '/v2/reports/{reportId}', params] as const
}

export function getV2ReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ReportsReportIdQueryKey>
  >({
    queryKey: getV2ReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SettlementsQueryKey(
  options?: Parameters<typeof client.v2.settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements', keyArgs] as const
}

export function getV2SettlementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.settlements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsQueryKey>
  >({
    queryKey: getV2SettlementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Settlements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SettlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Settlements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.settlements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SettlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdQueryKey(
  params: Parameters<typeof client.v2.settlements>[0],
) {
  return ['v2', '/v2/settlements/{settlementId}', params] as const
}

export function getV2SettlementsSettlementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsSettlementIdQueryKey>
  >({
    queryKey: getV2SettlementsSettlementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .settlements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdQueryKey>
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
      ...getV2SettlementsSettlementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SettlementsSettlementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SettlementsOpenQueryKey() {
  return ['v2', '/v2/settlements/open'] as const
}

export function getV2SettlementsOpenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.open.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.settlements.open.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.settlements.open.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsOpenQueryKey>
  >({
    queryKey: getV2SettlementsOpenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.settlements.open.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.open.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SettlementsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SettlementsOpen<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.open.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.settlements.open.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.open.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SettlementsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SettlementsNextQueryKey() {
  return ['v2', '/v2/settlements/next'] as const
}

export function getV2SettlementsNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.next.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.settlements.next.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.settlements.next.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsNextQueryKey>
  >({
    queryKey: getV2SettlementsNextQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.settlements.next.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.next.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SettlementsNextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SettlementsNext<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.settlements.next.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.settlements.next.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.settlements.next.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SettlementsNextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdPaymentsQueryKey(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/payments', params, keyArgs] as const
}

export function getV2SettlementsSettlementIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsSettlementIdPaymentsQueryKey>
  >({
    queryKey: getV2SettlementsSettlementIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .settlements(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdPaymentsQueryKey>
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
      ...getV2SettlementsSettlementIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SettlementsSettlementIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SettlementsSettlementIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdCapturesQueryKey(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/captures', params, keyArgs] as const
}

export function getV2SettlementsSettlementIdCapturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsSettlementIdCapturesQueryKey>
  >({
    queryKey: getV2SettlementsSettlementIdCapturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .settlements(params)
        .captures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdCapturesQueryKey>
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
      ...getV2SettlementsSettlementIdCapturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SettlementsSettlementIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['captures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdCapturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SettlementsSettlementIdCapturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdRefundsQueryKey(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/refunds', params, keyArgs] as const
}

export function getV2SettlementsSettlementIdRefundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsSettlementIdRefundsQueryKey>
  >({
    queryKey: getV2SettlementsSettlementIdRefundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .settlements(params)
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdRefundsQueryKey>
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
      ...getV2SettlementsSettlementIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SettlementsSettlementIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SettlementsSettlementIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SettlementsSettlementIdChargebacksQueryKey(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/settlements/{settlementId}/chargebacks', params, keyArgs] as const
}

export function getV2SettlementsSettlementIdChargebacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SettlementsSettlementIdChargebacksQueryKey>
  >({
    queryKey: getV2SettlementsSettlementIdChargebacksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .settlements(params)
        .chargebacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdChargebacksQueryKey>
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
      ...getV2SettlementsSettlementIdChargebacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SettlementsSettlementIdChargebacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SettlementsSettlementIdChargebacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.settlements>['chargebacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SettlementsSettlementIdChargebacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InvoicesQueryKey(options?: Parameters<typeof client.v2.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoices', keyArgs] as const
}

export function getV2InvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicesQueryKey>
  >({
    queryKey: getV2InvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2InvoicesInvoiceIdQueryKey(params: Parameters<typeof client.v2.invoices>[0]) {
  return ['v2', '/v2/invoices/{invoiceId}', params] as const
}

export function getV2InvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
  >({
    queryKey: getV2InvoicesInvoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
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
      ...getV2InvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PermissionsQueryKey() {
  return ['v2', '/v2/permissions'] as const
}

export function getV2PermissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PermissionsQueryKey>
  >({
    queryKey: getV2PermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Permissions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Permissions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PermissionsPermissionIdQueryKey(
  params: Parameters<typeof client.v2.permissions>[0],
  options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/permissions/{permissionId}', params, keyArgs] as const
}

export function getV2PermissionsPermissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.permissions>[0],
  options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PermissionsPermissionIdQueryKey>
  >({
    queryKey: getV2PermissionsPermissionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PermissionsPermissionIdQueryKey>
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
      ...getV2PermissionsPermissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PermissionsPermissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2OrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client.v2.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/organizations/{organizationId}', params, keyArgs] as const
}

export function getV2OrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getV2OrganizationsOrganizationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsOrganizationIdQueryKey>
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
      ...getV2OrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2OrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2OrganizationsMeQueryKey() {
  return ['v2', '/v2/organizations/me'] as const
}

export function getV2OrganizationsMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.organizations.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.organizations.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.organizations.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrganizationsMeQueryKey>
  >({
    queryKey: getV2OrganizationsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.organizations.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2OrganizationsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OrganizationsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.organizations.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.organizations.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2OrganizationsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2OrganizationsMePartnerQueryKey() {
  return ['v2', '/v2/organizations/me/partner'] as const
}

export function getV2OrganizationsMePartnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.organizations.me.partner.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrganizationsMePartnerQueryKey>
  >({
    queryKey: getV2OrganizationsMePartnerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.organizations.me.partner.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsMePartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.partner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2OrganizationsMePartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OrganizationsMePartner<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.organizations.me.partner.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrganizationsMePartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.organizations.me.partner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2OrganizationsMePartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ProfilesQueryKey(options?: Parameters<typeof client.v2.profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/profiles', keyArgs] as const
}

export function getV2ProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProfilesQueryKey>
  >({
    queryKey: getV2ProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.profiles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.profiles.post>[0]
          options?: Parameters<typeof client.v2.profiles.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/profiles/{profileId}', params, keyArgs] as const
}

export function getV2ProfilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProfilesProfileIdQueryKey>
  >({
    queryKey: getV2ProfilesProfileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesProfileIdQueryKey>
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
      ...getV2ProfilesProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProfilesProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.profiles>[0]) {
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
      const { data, error } = await client.v2.profiles(params).delete(body, options)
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
  params: Parameters<typeof client.v2.profiles>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.profiles>[0]) {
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
      const { data, error } = await client.v2.profiles(params).patch(body, options)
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
  params: Parameters<typeof client.v2.profiles>[0],
  options?: {
    mutation?: Omit<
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

export function getV2ProfilesMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.profiles.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProfilesMeQueryKey>
  >({
    queryKey: getV2ProfilesMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.profiles.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProfilesMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ProfilesMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ProfilesMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.profiles.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.profiles.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProfilesMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.profiles.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ProfilesMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2OnboardingMeQueryKey() {
  return ['v2', '/v2/onboarding/me'] as const
}

export function getV2OnboardingMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.onboarding.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2OnboardingMeQueryKey>
  >({
    queryKey: getV2OnboardingMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.onboarding.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2OnboardingMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2OnboardingMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.onboarding.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2OnboardingMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OnboardingMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2OnboardingMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.onboarding.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2OnboardingMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.onboarding.me.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onboarding.me.post>[0]
          options?: Parameters<typeof client.v2.onboarding.me.post>[1]
        },
        TOnMutateResult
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

export function getV2CapabilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.capabilities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.capabilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CapabilitiesQueryKey>
  >({
    queryKey: getV2CapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Capabilities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Capabilities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.capabilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ClientsQueryKey(options?: Parameters<typeof client.v2.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/clients', keyArgs] as const
}

export function getV2ClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ClientsQueryKey>
  >({
    queryKey: getV2ClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ClientsOrganizationIdQueryKey(
  params: Parameters<typeof client.v2.clients>[0],
  options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/clients/{organizationId}', params, keyArgs] as const
}

export function getV2ClientsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.clients>[0],
  options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ClientsOrganizationIdQueryKey>
  >({
    queryKey: getV2ClientsOrganizationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ClientsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ClientsOrganizationIdQueryKey>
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
      ...getV2ClientsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ClientsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ClientsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ClientsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.webhooks.post>[0]
          options?: Parameters<typeof client.v2.webhooks.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks/{webhookId}', params, keyArgs] as const
}

export function getV2WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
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
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.webhooks>[0]) {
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
      const { data, error } = await client.v2.webhooks(params).delete(body, options)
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
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.webhooks>[0]) {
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
      const { data, error } = await client.v2.webhooks(params).patch(body, options)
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
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.webhooks>[0]) {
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
      const { data, error } = await client.v2.webhooks(params).ping.post(body, options)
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
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/{webhookEventId}', params, keyArgs] as const
}

export function getV2EventsWebhookEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventsWebhookEventIdQueryKey>
  >({
    queryKey: getV2EventsWebhookEventIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventsWebhookEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventsWebhookEventIdQueryKey>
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
      ...getV2EventsWebhookEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EventsWebhookEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventsWebhookEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EventsWebhookEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2ConnectBalanceTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConnectBalanceTransfersQueryKey>
  >({
    queryKey: getV2ConnectBalanceTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.connect['balance-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConnectBalanceTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ConnectBalanceTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ConnectBalanceTransfers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.connect)['balance-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConnectBalanceTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.connect)['balance-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ConnectBalanceTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.v2.connect)['balance-transfers']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/connect/balance-transfers/{balanceTransferId}', params, keyArgs] as const
}

export function getV2ConnectBalanceTransfersBalanceTransferIdQueryOptions<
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
  params: Parameters<(typeof client.v2.connect)['balance-transfers']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConnectBalanceTransfersBalanceTransferIdQueryKey>
  >({
    queryKey: getV2ConnectBalanceTransfersBalanceTransferIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.connect['balance-transfers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2.connect)['balance-transfers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConnectBalanceTransfersBalanceTransferIdQueryKey>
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
      ...getV2ConnectBalanceTransfersBalanceTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ConnectBalanceTransfersBalanceTransferId<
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
  params: Parameters<(typeof client.v2.connect)['balance-transfers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConnectBalanceTransfersBalanceTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.connect)['balance-transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ConnectBalanceTransfersBalanceTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentsQueryKey(options?: Parameters<typeof client.v2.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments', keyArgs] as const
}

export function getV2PaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsQueryKey>
  >({
    queryKey: getV2PaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.payments.post>[0]
          options?: Parameters<typeof client.v2.payments.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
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
      ...getV2PaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
      const { data, error } = await client.v2.payments(params).delete(body, options)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
      const { data, error } = await client.v2.payments(params).patch(body, options)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
        .payments(params)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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

export function getV2UnmatchedCreditTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UnmatchedCreditTransfersQueryKey>
  >({
    queryKey: getV2UnmatchedCreditTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UnmatchedCreditTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UnmatchedCreditTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UnmatchedCreditTransfers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['unmatched-credit-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UnmatchedCreditTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['unmatched-credit-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UnmatchedCreditTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey(
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
) {
  return ['v2', '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}', params] as const
}

export function getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryOptions<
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
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey>
  >({
    queryKey: getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['unmatched-credit-transfers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey>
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
      ...getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UnmatchedCreditTransfersUnmatchedCreditTransferId<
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
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['unmatched-credit-transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]) {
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
      const { data, error } = await client.v2['unmatched-credit-transfers'](params).match.post(
        body,
        options,
      )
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
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0]) {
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
      const { data, error } = await client.v2['unmatched-credit-transfers'](params).return.post(
        body,
        options,
      )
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
  params: Parameters<(typeof client.v2)['unmatched-credit-transfers']>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.sessions.post>[0]
          options?: Parameters<typeof client.v2.sessions.post>[1]
        },
        TOnMutateResult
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

export function getV2SessionsSessionIdQueryKey(params: Parameters<typeof client.v2.sessions>[0]) {
  return ['v2', '/v2/sessions/{sessionId}', params] as const
}

export function getV2SessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sessions>[0],
  options?: Parameters<ReturnType<typeof client.v2.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SessionsSessionIdQueryKey>
  >({
    queryKey: getV2SessionsSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SessionsSessionIdQueryKey>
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
      ...getV2SessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2MethodsQueryKey(options?: Parameters<typeof client.v2.methods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods', keyArgs] as const
}

export function getV2MethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MethodsQueryKey>
  >({
    queryKey: getV2MethodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Methods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Methods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2MethodsAllQueryKey(options?: Parameters<typeof client.v2.methods.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods/all', keyArgs] as const
}

export function getV2MethodsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.methods.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MethodsAllQueryKey>
  >({
    queryKey: getV2MethodsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.methods.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2MethodsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MethodsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2MethodsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.methods.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.methods.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.methods.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MethodsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2MethodsMethodIdQueryKey(
  params: Parameters<typeof client.v2.methods>[0],
  options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/methods/{methodId}', params, keyArgs] as const
}

export function getV2MethodsMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.methods>[0],
  options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MethodsMethodIdQueryKey>
  >({
    queryKey: getV2MethodsMethodIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .methods(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MethodsMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.methods>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MethodsMethodIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2MethodsMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.methods>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.methods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MethodsMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.methods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MethodsMethodIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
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
      const { data, error } = await client.v2.profiles(params).methods(params2).post(body, options)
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['post']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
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
        .profiles(params)
        .methods(params2)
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0],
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
        .profiles(params)
        .methods(params2)
        .issuers(params3)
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0],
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
        .profiles(params)
        .methods(params2)
        .issuers(params3)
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
  params: Parameters<typeof client.v2.profiles>[0],
  params2: Parameters<ReturnType<typeof client.v2.profiles>['methods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.profiles>['methods']>['issuers']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/refunds', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdRefundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdRefundsQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdRefundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRefundsQueryKey>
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
      ...getV2PaymentsPaymentIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
      const { data, error } = await client.v2.payments(params).refunds.post(body, options)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/refunds/{refundId}', params, params2, keyArgs] as const
}

export function getV2PaymentsPaymentIdRefundsRefundIdQueryOptions<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdRefundsRefundIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdRefundsRefundIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .refunds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRefundsRefundIdQueryKey>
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
      ...getV2PaymentsPaymentIdRefundsRefundIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdRefundsRefundId<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['refunds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdRefundsRefundIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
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
        .payments(params)
        .refunds(params2)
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['refunds']>[0],
  options?: {
    mutation?: Omit<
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

export function getV2RefundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2RefundsQueryKey>
  >({
    queryKey: getV2RefundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2RefundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2RefundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdChargebacksQueryKey(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/chargebacks', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdChargebacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdChargebacksQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdChargebacksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .chargebacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdChargebacksQueryKey>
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
      ...getV2PaymentsPaymentIdChargebacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdChargebacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdChargebacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdChargebacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey(
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payments/{paymentId}/chargebacks/{chargebackId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2PaymentsPaymentIdChargebacksChargebackIdQueryOptions<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .chargebacks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey>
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
      ...getV2PaymentsPaymentIdChargebacksChargebackIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdChargebacksChargebackId<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['chargebacks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdChargebacksChargebackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['chargebacks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdChargebacksChargebackIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getV2ChargebacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chargebacks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.chargebacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ChargebacksQueryKey>
  >({
    queryKey: getV2ChargebacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.chargebacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Chargebacks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chargebacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ChargebacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.chargebacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ChargebacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Chargebacks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chargebacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.chargebacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ChargebacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.chargebacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ChargebacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdCapturesQueryKey(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/captures', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdCapturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdCapturesQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdCapturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .captures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdCapturesQueryKey>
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
      ...getV2PaymentsPaymentIdCapturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['captures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdCapturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdCapturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
      const { data, error } = await client.v2.payments(params).captures.post(body, options)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['captures']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/captures/{captureId}', params, params2, keyArgs] as const
}

export function getV2PaymentsPaymentIdCapturesCaptureIdQueryOptions<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['captures']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdCapturesCaptureIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdCapturesCaptureIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .captures(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['captures']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdCapturesCaptureIdQueryKey>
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
      ...getV2PaymentsPaymentIdCapturesCaptureIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdCapturesCaptureId<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['captures']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdCapturesCaptureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['captures']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdCapturesCaptureIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getV2PaymentLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['payment-links']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentLinksQueryKey>
  >({
    queryKey: getV2PaymentLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PaymentLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-links/{paymentLinkId}', params, keyArgs] as const
}

export function getV2PaymentLinksPaymentLinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentLinksPaymentLinkIdQueryKey>
  >({
    queryKey: getV2PaymentLinksPaymentLinkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-links'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksPaymentLinkIdQueryKey>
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
      ...getV2PaymentLinksPaymentLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentLinksPaymentLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksPaymentLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentLinksPaymentLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.v2)['payment-links']>[0]) {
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
      const { data, error } = await client.v2['payment-links'](params).delete(body, options)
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client.v2)['payment-links']>[0]) {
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
      const { data, error } = await client.v2['payment-links'](params).patch(body, options)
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-links/{paymentLinkId}/payments', params, keyArgs] as const
}

export function getV2PaymentLinksPaymentLinkIdPaymentsQueryOptions<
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentLinksPaymentLinkIdPaymentsQueryKey>
  >({
    queryKey: getV2PaymentLinksPaymentLinkIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-links'](params).payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksPaymentLinkIdPaymentsQueryKey>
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
      ...getV2PaymentLinksPaymentLinkIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentLinksPaymentLinkIdPayments<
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
  params: Parameters<(typeof client.v2)['payment-links']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentLinksPaymentLinkIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-links']>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentLinksPaymentLinkIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2TerminalsQueryKey(options?: Parameters<typeof client.v2.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals', keyArgs] as const
}

export function getV2TerminalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.terminals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsQueryKey>
  >({
    queryKey: getV2TerminalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Terminals<
  TData = Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Terminals<
  TData = Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2TerminalsTerminalIdQueryKey(
  params: Parameters<typeof client.v2.terminals>[0],
  options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals/{terminalId}', params, keyArgs] as const
}

export function getV2TerminalsTerminalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals>[0],
  options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsTerminalIdQueryKey>
  >({
    queryKey: getV2TerminalsTerminalIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .terminals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.terminals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsTerminalIdQueryKey>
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
      ...getV2TerminalsTerminalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TerminalsTerminalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsTerminalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TerminalsTerminalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2TerminalsPairingCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsPairingCodesQueryKey>
  >({
    queryKey: getV2TerminalsPairingCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.terminals['pairing-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsPairingCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TerminalsPairingCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TerminalsPairingCodes<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.terminals)['pairing-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsPairingCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.terminals)['pairing-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TerminalsPairingCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/terminals/pairing-codes/{pairingCodeId}', params, keyArgs] as const
}

export function getV2TerminalsPairingCodesPairingCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsPairingCodesPairingCodeIdQueryKey>
  >({
    queryKey: getV2TerminalsPairingCodesPairingCodeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.terminals['pairing-codes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsPairingCodesPairingCodeIdQueryKey>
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
      ...getV2TerminalsPairingCodesPairingCodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TerminalsPairingCodesPairingCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsPairingCodesPairingCodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TerminalsPairingCodesPairingCodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0]) {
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
      const { data, error } = await client.v2.terminals['pairing-codes'](params).delete(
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
  params: Parameters<(typeof client.v2.terminals)['pairing-codes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.terminals)['pairing-codes']>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/disputes', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdDisputesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdDisputesQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdDisputesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .disputes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdDisputesQueryKey>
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
      ...getV2PaymentsPaymentIdDisputesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdDisputes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['disputes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdDisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['disputes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdDisputesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DisputesQueryKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function getV2DisputesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesQueryKey>
  >({
    queryKey: getV2DisputesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DisputesDisputeIdQueryKey(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{disputeId}', params, keyArgs] as const
}

export function getV2DisputesDisputeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdQueryKey>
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
      ...getV2DisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DisputesDisputeIdDefensesQueryKey(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{disputeId}/defenses', params, keyArgs] as const
}

export function getV2DisputesDisputeIdDefensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdDefensesQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdDefensesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .defenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdDefensesQueryKey>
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
      ...getV2DisputesDisputeIdDefensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeIdDefenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdDefensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['defenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdDefensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.disputes>[0]) {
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
      const { data, error } = await client.v2.disputes(params).defenses.post(body, options)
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
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.disputes>[0]) {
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
      const { data, error } = await client.v2.disputes(params).resolutions.post(body, options)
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
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{disputeId}/defenses/{defenseId}', params, params2, keyArgs] as const
}

export function getV2DisputesDisputeIdDefensesDefenseIdQueryOptions<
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
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdDefensesDefenseIdQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdDefensesDefenseIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .defenses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdDefensesDefenseIdQueryKey>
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
      ...getV2DisputesDisputeIdDefensesDefenseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeIdDefensesDefenseId<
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
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['defenses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdDefensesDefenseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['defenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdDefensesDefenseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FilesQueryKey(options?: Parameters<typeof client.v2.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/files', keyArgs] as const
}

export function getV2FilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2FilesQueryKey>
  >({
    queryKey: getV2FilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.files.post>[0]
          options?: Parameters<typeof client.v2.files.post>[1]
        },
        TOnMutateResult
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

export function getV2FilesFileIdQueryKey(params: Parameters<typeof client.v2.files>[0]) {
  return ['v2', '/v2/files/{fileId}', params] as const
}

export function getV2FilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.files>[0],
  options?: Parameters<ReturnType<typeof client.v2.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2FilesFileIdQueryKey>
  >({
    queryKey: getV2FilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2FilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2FilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdRoutesQueryKey(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments/{paymentId}/routes', params, keyArgs] as const
}

export function getV2PaymentsPaymentIdRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdRoutesQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdRoutesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRoutesQueryKey>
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
      ...getV2PaymentsPaymentIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.payments>[0]) {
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
      const { data, error } = await client.v2.payments(params).routes.post(body, options)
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
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['routes']>[0],
) {
  return ['v2', '/v2/payments/{paymentId}/routes/{routeId}', params, params2] as const
}

export function getV2PaymentsPaymentIdRoutesRouteIdQueryOptions<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['routes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdRoutesRouteIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdRoutesRouteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .routes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['routes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRoutesRouteIdQueryKey>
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
      ...getV2PaymentsPaymentIdRoutesRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentIdRoutesRouteId<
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
  params: Parameters<typeof client.v2.payments>[0],
  params2: Parameters<ReturnType<typeof client.v2.payments>['routes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdRoutesRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.payments>['routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdRoutesRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersQueryKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function getV2CustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersQueryKey>
  >({
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.customers.post>[0]
          options?: Parameters<typeof client.v2.customers.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}', params, keyArgs] as const
}

export function getV2CustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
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
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.customers>[0]) {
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
      const { data, error } = await client.v2.customers(params).delete(body, options)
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.customers>[0]) {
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
      const { data, error } = await client.v2.customers(params).patch(body, options)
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/payments', params, keyArgs] as const
}

export function getV2CustomersCustomerIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdPaymentsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdPaymentsQueryKey>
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
      ...getV2CustomersCustomerIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.customers>[0]) {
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
      const { data, error } = await client.v2.customers(params).payments.post(body, options)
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/mandates', params, keyArgs] as const
}

export function getV2CustomersCustomerIdMandatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdMandatesQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdMandatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .mandates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdMandatesQueryKey>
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
      ...getV2CustomersCustomerIdMandatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdMandates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['mandates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdMandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['mandates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdMandatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.customers>[0]) {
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
      const { data, error } = await client.v2.customers(params).mandates.post(body, options)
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/mandates/{mandateId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdMandatesMandateIdQueryOptions<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdMandatesMandateIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdMandatesMandateIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .mandates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdMandatesMandateIdQueryKey>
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
      ...getV2CustomersCustomerIdMandatesMandateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdMandatesMandateId<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdMandatesMandateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['mandates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdMandatesMandateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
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
        .customers(params)
        .mandates(params2)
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['mandates']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/subscriptions', params, keyArgs] as const
}

export function getV2CustomersCustomerIdSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdSubscriptionsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsQueryKey>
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
      ...getV2CustomersCustomerIdSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.customers>[0]) {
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
      const { data, error } = await client.v2.customers(params).subscriptions.post(body, options)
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
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryOptions<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .subscriptions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey>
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
      ...getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdSubscriptionsSubscriptionId<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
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
        .customers(params)
        .subscriptions(params2)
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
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
        .customers(params)
        .subscriptions(params2)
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getV2SubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SubscriptionsQueryKey>
  >({
    queryKey: getV2SubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Subscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Subscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/subscriptions/{subscriptionId}/payments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryOptions<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .subscriptions(params2)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey>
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
      ...getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments<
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
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['subscriptions']>['payments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getV2SalesInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SalesInvoicesQueryKey>
  >({
    queryKey: getV2SalesInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['sales-invoices'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SalesInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SalesInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SalesInvoices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['sales-invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SalesInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['sales-invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SalesInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sales-invoices/{salesInvoiceId}', params, keyArgs] as const
}

export function getV2SalesInvoicesSalesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SalesInvoicesSalesInvoiceIdQueryKey>
  >({
    queryKey: getV2SalesInvoicesSalesInvoiceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['sales-invoices'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SalesInvoicesSalesInvoiceIdQueryKey>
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
      ...getV2SalesInvoicesSalesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SalesInvoicesSalesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['sales-invoices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SalesInvoicesSalesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['sales-invoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SalesInvoicesSalesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.v2)['sales-invoices']>[0]) {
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
      const { data, error } = await client.v2['sales-invoices'](params).delete(body, options)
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
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client.v2)['sales-invoices']>[0]) {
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
      const { data, error } = await client.v2['sales-invoices'](params).patch(body, options)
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
  params: Parameters<(typeof client.v2)['sales-invoices']>[0],
  options?: {
    mutation?: Omit<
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

export function getV2BusinessAccountsAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsAccountsQueryKey>
  >({
    queryKey: getV2BusinessAccountsAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts'].accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2BusinessAccountsAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsAccounts<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['business-accounts']['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['business-accounts']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2BusinessAccountsAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/business-accounts/accounts/{businessAccountId}', params, keyArgs] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdQueryOptions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdQueryKey>
  >({
    queryKey: getV2BusinessAccountsAccountsBusinessAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdQueryKey>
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
      ...getV2BusinessAccountsAccountsBusinessAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsAccountsBusinessAccountId<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsAccountsBusinessAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey(
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/accounts/{businessAccountId}/transactions',
    params,
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryOptions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey>
  >({
    queryKey: getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey>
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
      ...getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsAccountsBusinessAccountIdTransactions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsAccountsBusinessAccountIdTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey(
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
  >[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryOptions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey
    >
  >({
    queryKey: getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']
        .accounts(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey
        >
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
      ...getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId<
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
  params: Parameters<(typeof client.v2)['business-accounts']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['accounts']>['transactions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<(typeof client.v2)['business-accounts']['transfers']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/business-accounts/transfers/{businessAccountsTransferId}',
    params,
    keyArgs,
  ] as const
}

export function getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryOptions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['transfers']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey>
  >({
    queryKey: getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['business-accounts']['transfers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey>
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
      ...getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsTransfersBusinessAccountsTransferId<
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
  params: Parameters<(typeof client.v2)['business-accounts']['transfers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['business-accounts']['transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsTransfersBusinessAccountsTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getV2BusinessAccountsDraftTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsDraftTransfersQueryKey>
  >({
    queryKey: getV2BusinessAccountsDraftTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']['draft-transfers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsDraftTransfersQueryKey>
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
      ...getV2BusinessAccountsDraftTransfersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsDraftTransfers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BusinessAccountsDraftTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsDraftTransfersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/business-accounts/draft-transfers/{draftTransferId}', params, keyArgs] as const
}

export function getV2BusinessAccountsDraftTransfersDraftTransferIdQueryOptions<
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
  params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['business-accounts']['draft-transfers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey>
  >({
    queryKey: getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['business-accounts']
        ['draft-transfers'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey>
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
      ...getV2BusinessAccountsDraftTransfersDraftTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BusinessAccountsDraftTransfersDraftTransferId<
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
  params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV2BusinessAccountsDraftTransfersDraftTransferIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2BusinessAccountsDraftTransfersDraftTransferIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0]) {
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
        ['draft-transfers'](params)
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
  params: Parameters<(typeof client.v2)['business-accounts']['draft-transfers']>[0],
  options?: {
    mutation?: Omit<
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

export function getV2PayoutsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.payouts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PayoutsQueryKey>
  >({
    queryKey: getV2PayoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Payouts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Payouts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payouts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.payouts.post>[0]
          options?: Parameters<typeof client.v2.payouts.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v2.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payouts/{payoutId}', params, keyArgs] as const
}

export function getV2PayoutsPayoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PayoutsPayoutIdQueryKey>
  >({
    queryKey: getV2PayoutsPayoutIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v2.payouts>[0]) {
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
      const { data, error } = await client.v2.payouts(params).delete(body, options)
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
  params: Parameters<typeof client.v2.payouts>[0],
  options?: {
    mutation?: Omit<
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
