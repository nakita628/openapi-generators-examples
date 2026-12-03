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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV1AuthenticateMutationKey() {
  return ['v1', '/v1/authenticate', 'POST'] as const
}

export function getPostV1AuthenticateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.authenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.authenticate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.authenticate.post>[0]
      options?: Parameters<typeof client.v1.authenticate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Authenticate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.authenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.authenticate.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.authenticate.post>[0]
          options?: Parameters<typeof client.v1.authenticate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthenticateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DeltasFundingsQueryKey(
  options: Parameters<typeof client.v1.deltas.fundings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/deltas/fundings', keyArgs] as const
}

export function getV1DeltasFundingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>['error'], null>,
>(options: Parameters<typeof client.v1.deltas.fundings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DeltasFundingsQueryKey>
  >({
    queryKey: getV1DeltasFundingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.deltas.fundings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DeltasFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeltasFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.deltas.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DeltasFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DeltasFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.deltas.fundings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeltasFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.deltas.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DeltasFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DeltasPaymentsQueryKey(
  options: Parameters<typeof client.v1.deltas.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/deltas/payments', keyArgs] as const
}

export function getV1DeltasPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>['error'], null>,
>(options: Parameters<typeof client.v1.deltas.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DeltasPaymentsQueryKey>
  >({
    queryKey: getV1DeltasPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.deltas.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DeltasPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeltasPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.deltas.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DeltasPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DeltasPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.deltas.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.deltas.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeltasPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.deltas.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DeltasPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FundingsFundingIdQueryKey(params: Parameters<typeof client.v1.fundings>[0]) {
  return ['v1', '/v1/fundings/{fundingId}', params] as const
}

export function getV1FundingsFundingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fundings>[0],
  options?: Parameters<ReturnType<typeof client.v1.fundings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FundingsFundingIdQueryKey>
  >({
    queryKey: getV1FundingsFundingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .fundings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FundingsFundingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fundings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FundingsFundingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.fundings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FundingsFundingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FundingsFundingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fundings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.fundings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FundingsFundingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.fundings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FundingsFundingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1LogoutMutationKey() {
  return ['v1', '/v1/logout', 'POST'] as const
}

export function getPostV1LogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.logout.post>[0]
      options?: Parameters<typeof client.v1.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Logout<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.logout.post>[0]
          options?: Parameters<typeof client.v1.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PasswordResetMutationKey() {
  return ['v1', '/v1/password/reset', 'POST'] as const
}

export function getPostV1PasswordResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.password.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.password.reset.post>[0]
      options?: Parameters<typeof client.v1.password.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.password.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.password.reset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.password.reset.post>[0]
          options?: Parameters<typeof client.v1.password.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentChannelRulesQueryKey() {
  return ['v1', '/v1/paymentChannelRules'] as const
}

export function getV1PaymentChannelRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.paymentChannelRules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentChannelRulesQueryKey>
  >({
    queryKey: getV1PaymentChannelRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.paymentChannelRules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentChannelRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentChannelRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.paymentChannelRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PaymentChannelRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PaymentChannelRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentChannelRules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentChannelRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.paymentChannelRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PaymentChannelRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PaymentauditFundingsQueryKey(
  options: Parameters<typeof client.v1.paymentaudit.fundings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/paymentaudit/fundings', keyArgs] as const
}

export function getV1PaymentauditFundingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>['error'], null>,
>(options: Parameters<typeof client.v1.paymentaudit.fundings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentauditFundingsQueryKey>
  >({
    queryKey: getV1PaymentauditFundingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.paymentaudit.fundings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentauditFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentauditFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.paymentaudit.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PaymentauditFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PaymentauditFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentaudit.fundings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentauditFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.paymentaudit.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PaymentauditFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PaymentauditPayoutStatisticsQueryKey(
  options?: Parameters<typeof client.v1.paymentaudit.payoutStatistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/paymentaudit/payoutStatistics', keyArgs] as const
}

export function getV1PaymentauditPayoutStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.paymentaudit.payoutStatistics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentauditPayoutStatisticsQueryKey>
  >({
    queryKey: getV1PaymentauditPayoutStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.paymentaudit.payoutStatistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentauditPayoutStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentauditPayoutStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.paymentaudit.payoutStatistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentauditPayoutStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentauditPayoutStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentaudit.payoutStatistics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentauditPayoutStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.paymentaudit.payoutStatistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentauditPayoutStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PaymentsPaymentIdWithdrawMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/withdraw', 'POST'] as const
}

export function getPostV1PaymentsPaymentIdWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['withdraw']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPaymentIdWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsPaymentIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['withdraw']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['withdraw']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['withdraw']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentsPaymentIdWithdrawMutationOptions<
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

export function getV1PayorLinksQueryKey(options?: Parameters<typeof client.v1.payorLinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payorLinks', keyArgs] as const
}

export function getV1PayorLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payorLinks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payorLinks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayorLinksQueryKey>
  >({
    queryKey: getV1PayorLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payorLinks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PayorLinks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payorLinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payorLinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayorLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PayorLinks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payorLinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payorLinks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payorLinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayorLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PayorLinksMutationKey() {
  return ['v1', '/v1/payorLinks', 'POST'] as const
}

export function getPostV1PayorLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payorLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payorLinks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payorLinks.post>[0]
      options?: Parameters<typeof client.v1.payorLinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayorLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payorLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PayorLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payorLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payorLinks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.payorLinks.post>[0]
          options?: Parameters<typeof client.v1.payorLinks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PayorLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PayorsPayorIdQueryKey(params: Parameters<typeof client.v1.payors>[0]) {
  return ['v1', '/v1/payors/{payorId}', params] as const
}

export function getV1PayorsPayorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: Parameters<ReturnType<typeof client.v1.payors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayorsPayorIdQueryKey>
  >({
    queryKey: getV1PayorsPayorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PayorsPayorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorsPayorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayorsPayorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PayorsPayorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorsPayorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayorsPayorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PayorsPayorIdApplicationsMutationKey() {
  return ['v1', '/v1/payors/{payorId}/applications', 'POST'] as const
}

export function getPostV1PayorsPayorIdApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payors>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payors>['applications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payors>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayorsPayorIdApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payors(params).applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PayorsPayorIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['applications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payors>['applications']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payors>['applications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PayorsPayorIdApplicationsMutationOptions<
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

export function getPostV1PayorsPayorIdApplicationsApplicationIdKeysMutationKey() {
  return ['v1', '/v1/payors/{payorId}/applications/{applicationId}/keys', 'POST'] as const
}

export function getPostV1PayorsPayorIdApplicationsApplicationIdKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payors>[0],
  params2: Parameters<ReturnType<typeof client.v1.payors>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayorsPayorIdApplicationsApplicationIdKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .payors(params)
        .applications(params2)
        .keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PayorsPayorIdApplicationsApplicationIdKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payors>[0],
  params2: Parameters<ReturnType<typeof client.v1.payors>['applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.payors>['applications']>['keys']['post']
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
  const mutationDefaults = getPostV1PayorsPayorIdApplicationsApplicationIdKeysMutationOptions<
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

export function getV1PayorsPayorIdBrandingQueryKey(params: Parameters<typeof client.v1.payors>[0]) {
  return ['v1', '/v1/payors/{payorId}/branding', params] as const
}

export function getV1PayorsPayorIdBrandingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: Parameters<ReturnType<typeof client.v1.payors>['branding']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayorsPayorIdBrandingQueryKey>
  >({
    queryKey: getV1PayorsPayorIdBrandingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payors(params)
        .branding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PayorsPayorIdBranding<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorsPayorIdBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payors>['branding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PayorsPayorIdBrandingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PayorsPayorIdBranding<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayorsPayorIdBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payors>['branding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PayorsPayorIdBrandingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PayorsPayorIdBrandingLogosMutationKey() {
  return ['v1', '/v1/payors/{payorId}/branding/logos', 'POST'] as const
}

export function getPostV1PayorsPayorIdBrandingLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayorsPayorIdBrandingLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payors(params).branding.logos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PayorsPayorIdBrandingLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payors>['branding']['logos']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PayorsPayorIdBrandingLogosMutationOptions<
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

export function getPostV1PayorsPayorIdReminderEmailsUpdateMutationKey() {
  return ['v1', '/v1/payors/{payorId}/reminderEmailsUpdate', 'POST'] as const
}

export function getPostV1PayorsPayorIdReminderEmailsUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayorsPayorIdReminderEmailsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .payors(params)
        .reminderEmailsUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PayorsPayorIdReminderEmailsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.payors>['reminderEmailsUpdate']['post']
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
  const mutationDefaults = getPostV1PayorsPayorIdReminderEmailsUpdateMutationOptions<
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

export function getPostV1SourceAccountsSourceAccountIdNotificationsMutationKey() {
  return ['v1', '/v1/sourceAccounts/{sourceAccountId}/notifications', 'POST'] as const
}

export function getPostV1SourceAccountsSourceAccountIdNotificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceAccountsSourceAccountIdNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .sourceAccounts(params)
        .notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SourceAccountsSourceAccountIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.sourceAccounts>['notifications']['post']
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
  const mutationDefaults = getPostV1SourceAccountsSourceAccountIdNotificationsMutationOptions<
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

export function getV1SupportedCountriesQueryKey() {
  return ['v1', '/v1/supportedCountries'] as const
}

export function getV1SupportedCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.supportedCountries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.supportedCountries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.supportedCountries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SupportedCountriesQueryKey>
  >({
    queryKey: getV1SupportedCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.supportedCountries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SupportedCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.supportedCountries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.supportedCountries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SupportedCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.supportedCountries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SupportedCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SupportedCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.supportedCountries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.supportedCountries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SupportedCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.supportedCountries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SupportedCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ValidateMutationKey() {
  return ['v1', '/v1/validate', 'POST'] as const
}

export function getPostV1ValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.validate.post>[0]
      options?: Parameters<typeof client.v1.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Validate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.validate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.validate.post>[0]
          options?: Parameters<typeof client.v1.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksQueryKey(options: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function getV1WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.v1.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksQueryKey>
  >({
    queryKey: getV1WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.webhooks.post>[0]
          options?: Parameters<typeof client.v1.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksWebhookIdQueryKey(params: Parameters<typeof client.v1.webhooks>[0]) {
  return ['v1', '/v1/webhooks/{webhookId}', params] as const
}

export function getV1WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV1WebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/webhooks/{webhookId}', 'POST'] as const
}

export function getPostV1WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.webhooks>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.webhooks>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1WebhooksWebhookIdPingMutationKey() {
  return ['v1', '/v1/webhooks/{webhookId}/ping', 'POST'] as const
}

export function getPostV1WebhooksWebhookIdPingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['ping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['ping']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['ping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksWebhookIdPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WebhooksWebhookIdPing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['ping']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.webhooks>['ping']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.webhooks>['ping']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WebhooksWebhookIdPingMutationOptions<TError, TOnMutateResult>(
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

export function getV2CurrenciesQueryKey() {
  return ['v2', '/v2/currencies'] as const
}

export function getV2CurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.currencies.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CurrenciesQueryKey>
  >({
    queryKey: getV2CurrenciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Currencies<
  TData = Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Currencies<
  TData = Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2FundingAccountsQueryKey(
  options?: Parameters<typeof client.v2.fundingAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/fundingAccounts', keyArgs] as const
}

export function getV2FundingAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.fundingAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2FundingAccountsQueryKey>
  >({
    queryKey: getV2FundingAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.fundingAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2FundingAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FundingAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.fundingAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2FundingAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2FundingAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.fundingAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FundingAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.fundingAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2FundingAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2FundingAccountsMutationKey() {
  return ['v2', '/v2/fundingAccounts', 'POST'] as const
}

export function getPostV2FundingAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fundingAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.fundingAccounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.fundingAccounts.post>[0]
      options?: Parameters<typeof client.v2.fundingAccounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FundingAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.fundingAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FundingAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fundingAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.fundingAccounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.fundingAccounts.post>[0]
          options?: Parameters<typeof client.v2.fundingAccounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2FundingAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2FundingAccountsFundingAccountIdQueryKey(
  params: Parameters<typeof client.v2.fundingAccounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.fundingAccounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/fundingAccounts/{fundingAccountId}', params, keyArgs] as const
}

export function getV2FundingAccountsFundingAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.fundingAccounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.fundingAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2FundingAccountsFundingAccountIdQueryKey>
  >({
    queryKey: getV2FundingAccountsFundingAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .fundingAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2FundingAccountsFundingAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.fundingAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FundingAccountsFundingAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.fundingAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2FundingAccountsFundingAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2FundingAccountsFundingAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.fundingAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.fundingAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FundingAccountsFundingAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.fundingAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2FundingAccountsFundingAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PayorsPayorIdQueryKey(params: Parameters<typeof client.v2.payors>[0]) {
  return ['v2', '/v2/payors/{payorId}', params] as const
}

export function getV2PayorsPayorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payors>[0],
  options?: Parameters<ReturnType<typeof client.v2.payors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PayorsPayorIdQueryKey>
  >({
    queryKey: getV2PayorsPayorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PayorsPayorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayorsPayorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PayorsPayorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PayorsPayorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.payors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PayorsPayorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PayorsPayorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SourceAccountsQueryKey(
  options?: Parameters<typeof client.v2.sourceAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sourceAccounts', keyArgs] as const
}

export function getV2SourceAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sourceAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SourceAccountsQueryKey>
  >({
    queryKey: getV2SourceAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sourceAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SourceAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sourceAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SourceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SourceAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sourceAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sourceAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SourceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SourceAccountsSourceAccountIdQueryKey(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
) {
  return ['v2', '/v2/sourceAccounts/{sourceAccountId}', params] as const
}

export function getV2SourceAccountsSourceAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SourceAccountsSourceAccountIdQueryKey>
  >({
    queryKey: getV2SourceAccountsSourceAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .sourceAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SourceAccountsSourceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourceAccountsSourceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SourceAccountsSourceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SourceAccountsSourceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourceAccountsSourceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SourceAccountsSourceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2SourceAccountsSourceAccountIdFundingRequestMutationKey() {
  return ['v2', '/v2/sourceAccounts/{sourceAccountId}/fundingRequest', 'POST'] as const
}

export function getPostV2SourceAccountsSourceAccountIdFundingRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SourceAccountsSourceAccountIdFundingRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .sourceAccounts(params)
        .fundingRequest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SourceAccountsSourceAccountIdFundingRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.sourceAccounts>['fundingRequest']['post']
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
  const mutationDefaults = getPostV2SourceAccountsSourceAccountIdFundingRequestMutationOptions<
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

export function getPostV2SourceAccountsSourceAccountIdTransfersMutationKey() {
  return ['v2', '/v2/sourceAccounts/{sourceAccountId}/transfers', 'POST'] as const
}

export function getPostV2SourceAccountsSourceAccountIdTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SourceAccountsSourceAccountIdTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sourceAccounts(params).transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SourceAccountsSourceAccountIdTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.sourceAccounts>['transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SourceAccountsSourceAccountIdTransfersMutationOptions<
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

export function getV2SupportedCountriesQueryKey() {
  return ['v2', '/v2/supportedCountries'] as const
}

export function getV2SupportedCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.supportedCountries.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.supportedCountries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.supportedCountries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SupportedCountriesQueryKey>
  >({
    queryKey: getV2SupportedCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.supportedCountries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SupportedCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.supportedCountries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.supportedCountries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SupportedCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.supportedCountries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SupportedCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SupportedCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.supportedCountries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.supportedCountries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.supportedCountries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SupportedCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.supportedCountries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SupportedCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UsersQueryKey(options?: Parameters<typeof client.v2.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users', keyArgs] as const
}

export function getV2UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersQueryKey>
  >({
    queryKey: getV2UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UsersInviteMutationKey() {
  return ['v2', '/v2/users/invite', 'POST'] as const
}

export function getPostV2UsersInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.invite.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.invite.post>[0]
      options?: Parameters<typeof client.v2.users.invite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersInvite<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.invite.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.invite.post>[0]
          options?: Parameters<typeof client.v2.users.invite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UsersRegistrationSmsMutationKey() {
  return ['v2', '/v2/users/registration/sms', 'POST'] as const
}

export function getPostV2UsersRegistrationSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.registration.sms.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.registration.sms.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.registration.sms.post>[0]
      options?: Parameters<typeof client.v2.users.registration.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersRegistrationSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.registration.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersRegistrationSms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.registration.sms.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.registration.sms.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.registration.sms.post>[0]
          options?: Parameters<typeof client.v2.users.registration.sms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersRegistrationSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UsersSelfQueryKey() {
  return ['v2', '/v2/users/self'] as const
}

export function getV2UsersSelfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.self.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.users.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersSelfQueryKey>
  >({
    queryKey: getV2UsersSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.users.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UsersSelfMfaUnregisterMutationKey() {
  return ['v2', '/v2/users/self/mfa/unregister', 'POST'] as const
}

export function getPostV2UsersSelfMfaUnregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.mfa.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.self.mfa.unregister.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.self.mfa.unregister.post>[0]
      options?: Parameters<typeof client.v2.users.self.mfa.unregister.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersSelfMfaUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.self.mfa.unregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersSelfMfaUnregister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.mfa.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.self.mfa.unregister.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.self.mfa.unregister.post>[0]
          options?: Parameters<typeof client.v2.users.self.mfa.unregister.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersSelfMfaUnregisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UsersSelfPasswordMutationKey() {
  return ['v2', '/v2/users/self/password', 'POST'] as const
}

export function getPostV2UsersSelfPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.self.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.self.password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.self.password.post>[0]
      options?: Parameters<typeof client.v2.users.self.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersSelfPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.self.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersSelfPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.self.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.self.password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.self.password.post>[0]
          options?: Parameters<typeof client.v2.users.self.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersSelfPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UsersSelfPasswordValidateMutationKey() {
  return ['v2', '/v2/users/self/password/validate', 'POST'] as const
}

export function getPostV2UsersSelfPasswordValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.password.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.self.password.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.self.password.validate.post>[0]
      options?: Parameters<typeof client.v2.users.self.password.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersSelfPasswordValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.self.password.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersSelfPasswordValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.password.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.self.password.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.self.password.validate.post>[0]
          options?: Parameters<typeof client.v2.users.self.password.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersSelfPasswordValidateMutationOptions<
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

export function getPostV2UsersSelfUserDetailsUpdateMutationKey() {
  return ['v2', '/v2/users/self/userDetailsUpdate', 'POST'] as const
}

export function getPostV2UsersSelfUserDetailsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.userDetailsUpdate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.self.userDetailsUpdate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.self.userDetailsUpdate.post>[0]
      options?: Parameters<typeof client.v2.users.self.userDetailsUpdate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersSelfUserDetailsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.self.userDetailsUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersSelfUserDetailsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.users.self.userDetailsUpdate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.self.userDetailsUpdate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.self.userDetailsUpdate.post>[0]
          options?: Parameters<typeof client.v2.users.self.userDetailsUpdate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersSelfUserDetailsUpdateMutationOptions<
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

export function getV2UsersUserIdQueryKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}', params] as const
}

export function getV2UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdQueryKey>
  >({
    queryKey: getV2UsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2UsersUserIdMutationKey() {
  return ['v2', '/v2/users/{userId}', 'DELETE'] as const
}

export function getDeleteV2UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UsersUserIdDisableMutationKey() {
  return ['v2', '/v2/users/{userId}/disable', 'POST'] as const
}

export function getPostV2UsersUserIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.users>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.users>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2UsersUserIdEnableMutationKey() {
  return ['v2', '/v2/users/{userId}/enable', 'POST'] as const
}

export function getPostV2UsersUserIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.users>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.users>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdEnableMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2UsersUserIdMfaUnregisterMutationKey() {
  return ['v2', '/v2/users/{userId}/mfa/unregister', 'POST'] as const
}

export function getPostV2UsersUserIdMfaUnregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdMfaUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).mfa.unregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdMfaUnregister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['mfa']['unregister']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdMfaUnregisterMutationOptions<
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

export function getPostV2UsersUserIdRoleUpdateMutationKey() {
  return ['v2', '/v2/users/{userId}/roleUpdate', 'POST'] as const
}

export function getPostV2UsersUserIdRoleUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['roleUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['roleUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['roleUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['roleUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdRoleUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).roleUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdRoleUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['roleUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['roleUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.users>['roleUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['roleUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdRoleUpdateMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2UsersUserIdTokensMutationKey() {
  return ['v2', '/v2/users/{userId}/tokens', 'POST'] as const
}

export function getPostV2UsersUserIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.users>['tokens']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdTokensMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2UsersUserIdUnlockMutationKey() {
  return ['v2', '/v2/users/{userId}/unlock', 'POST'] as const
}

export function getPostV2UsersUserIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.users>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['unlock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.users>['unlock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['unlock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdUnlockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2UsersUserIdUserDetailsUpdateMutationKey() {
  return ['v2', '/v2/users/{userId}/userDetailsUpdate', 'POST'] as const
}

export function getPostV2UsersUserIdUserDetailsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersUserIdUserDetailsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).userDetailsUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UsersUserIdUserDetailsUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['userDetailsUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UsersUserIdUserDetailsUpdateMutationOptions<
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

export function getV3PayeesQueryKey(options: Parameters<typeof client.v3.payees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/payees', keyArgs] as const
}

export function getV3PayeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.get>>['error'], null>,
>(options: Parameters<typeof client.v3.payees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayeesQueryKey>
  >({
    queryKey: getV3PayeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.payees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3PayeesMutationKey() {
  return ['v3', '/v3/payees', 'POST'] as const
}

export function getPostV3PayeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.payees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.payees.post>[0]
      options?: Parameters<typeof client.v3.payees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Payees<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.payees.post>[0]
          options?: Parameters<typeof client.v3.payees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3PayeesBatchBatchIdQueryKey(
  params: Parameters<typeof client.v3.payees.batch>[0],
) {
  return ['v3', '/v3/payees/batch/{batchId}', params] as const
}

export function getV3PayeesBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.batch>[0],
  options?: Parameters<ReturnType<typeof client.v3.payees.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayeesBatchBatchIdQueryKey>
  >({
    queryKey: getV3PayeesBatchBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.payees
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayeesBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.batch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3PayeesBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PayeesBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.batch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3PayeesBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3PayeesDeltasQueryKey(
  options: Parameters<typeof client.v3.payees.deltas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/payees/deltas', keyArgs] as const
}

export function getV3PayeesDeltasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>['error'], null>,
>(options: Parameters<typeof client.v3.payees.deltas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayeesDeltasQueryKey>
  >({
    queryKey: getV3PayeesDeltasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.payees.deltas.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayeesDeltas<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.payees.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3PayeesDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PayeesDeltas<
  TData = Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payees.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.payees.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3PayeesDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3PayeesPayorsPayorIdInvitationStatusQueryKey(
  params: Parameters<typeof client.v3.payees.payors>[0],
  options?: Parameters<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/payees/payors/{payorId}/invitationStatus', params, keyArgs] as const
}

export function getV3PayeesPayorsPayorIdInvitationStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.payors>[0],
  options?: Parameters<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayeesPayorsPayorIdInvitationStatusQueryKey>
  >({
    queryKey: getV3PayeesPayorsPayorIdInvitationStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.payees
        .payors(params)
        .invitationStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayeesPayorsPayorIdInvitationStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.payors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesPayorsPayorIdInvitationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3PayeesPayorsPayorIdInvitationStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PayeesPayorsPayorIdInvitationStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payees.payors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesPayorsPayorIdInvitationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees.payors>['invitationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3PayeesPayorsPayorIdInvitationStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3PayeesPayeeIdQueryKey(
  params: Parameters<typeof client.v3.payees>[0],
  options?: Parameters<ReturnType<typeof client.v3.payees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/payees/{payeeId}', params, keyArgs] as const
}

export function getV3PayeesPayeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: Parameters<ReturnType<typeof client.v3.payees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayeesPayeeIdQueryKey>
  >({
    queryKey: getV3PayeesPayeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .payees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3PayeesPayeeIdMutationKey() {
  return ['v3', '/v3/payees/{payeeId}', 'DELETE'] as const
}

export function getDeleteV3PayeesPayeeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.payees>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payees>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3PayeesPayeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payees(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3PayeesPayeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.payees>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payees>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3PayeesPayeeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3PayeesPayeeIdInviteMutationKey() {
  return ['v3', '/v3/payees/{payeeId}/invite', 'POST'] as const
}

export function getPostV3PayeesPayeeIdInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.payees>['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payees>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayeesPayeeIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payees(params).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayeesPayeeIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.payees>['invite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payees>['invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayeesPayeeIdInviteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3PayeesPayeeIdPayeeDetailsUpdateMutationKey() {
  return ['v3', '/v3/payees/{payeeId}/payeeDetailsUpdate', 'POST'] as const
}

export function getPostV3PayeesPayeeIdPayeeDetailsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayeesPayeeIdPayeeDetailsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payees(params).payeeDetailsUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayeesPayeeIdPayeeDetailsUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payees>['payeeDetailsUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayeesPayeeIdPayeeDetailsUpdateMutationOptions<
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

export function getPostV3PayeesPayeeIdRemoteIdUpdateMutationKey() {
  return ['v3', '/v3/payees/{payeeId}/remoteIdUpdate', 'POST'] as const
}

export function getPostV3PayeesPayeeIdRemoteIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayeesPayeeIdRemoteIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payees(params).remoteIdUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayeesPayeeIdRemoteIdUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payees>['remoteIdUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayeesPayeeIdRemoteIdUpdateMutationOptions<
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

export function getV3PaymentauditPaymentsQueryKey(
  options?: Parameters<typeof client.v3.paymentaudit.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/paymentaudit/payments', keyArgs] as const
}

export function getV3PaymentauditPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.paymentaudit.payments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PaymentauditPaymentsQueryKey>
  >({
    queryKey: getV3PaymentauditPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.paymentaudit.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3PaymentauditPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.paymentaudit.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3PaymentauditPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PaymentauditPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.paymentaudit.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3PaymentauditPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3PaymentauditPaymentsPaymentIdQueryKey(
  params: Parameters<typeof client.v3.paymentaudit.payments>[0],
  options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/paymentaudit/payments/{paymentId}', params, keyArgs] as const
}

export function getV3PaymentauditPaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payments>[0],
  options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PaymentauditPaymentsPaymentIdQueryKey>
  >({
    queryKey: getV3PaymentauditPaymentsPaymentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.paymentaudit
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PaymentauditPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3PaymentauditPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PaymentauditPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3PaymentauditPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3PaymentauditPayoutsQueryKey(
  options: Parameters<typeof client.v3.paymentaudit.payouts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/paymentaudit/payouts', keyArgs] as const
}

export function getV3PaymentauditPayoutsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>['error'], null>,
>(options: Parameters<typeof client.v3.paymentaudit.payouts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PaymentauditPayoutsQueryKey>
  >({
    queryKey: getV3PaymentauditPayoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.paymentaudit.payouts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3PaymentauditPayouts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.paymentaudit.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3PaymentauditPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PaymentauditPayouts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.payouts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.paymentaudit.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3PaymentauditPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3PaymentauditPayoutsPayoutIdQueryKey(
  params: Parameters<typeof client.v3.paymentaudit.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/paymentaudit/payouts/{payoutId}', params, keyArgs] as const
}

export function getV3PaymentauditPayoutsPayoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PaymentauditPayoutsPayoutIdQueryKey>
  >({
    queryKey: getV3PaymentauditPayoutsPayoutIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.paymentaudit
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PaymentauditPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3PaymentauditPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PaymentauditPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.paymentaudit.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.paymentaudit.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3PaymentauditPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3PaymentauditTransactionsQueryKey(
  options?: Parameters<typeof client.v3.paymentaudit.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/paymentaudit/transactions', keyArgs] as const
}

export function getV3PaymentauditTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v3.paymentaudit.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PaymentauditTransactionsQueryKey>
  >({
    queryKey: getV3PaymentauditTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.paymentaudit.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3PaymentauditTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.paymentaudit.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3PaymentauditTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PaymentauditTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.paymentaudit.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PaymentauditTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.paymentaudit.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3PaymentauditTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3PayoutsMutationKey() {
  return ['v3', '/v3/payouts', 'POST'] as const
}

export function getPostV3PayoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.payouts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.payouts.post>[0]
      options?: Parameters<typeof client.v3.payouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Payouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.payouts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.payouts.post>[0]
          options?: Parameters<typeof client.v3.payouts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3PayoutsPayoutIdQueryKey(params: Parameters<typeof client.v3.payouts>[0]) {
  return ['v3', '/v3/payouts/{payoutId}', params] as const
}

export function getV3PayoutsPayoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v3.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayoutsPayoutIdQueryKey>
  >({
    queryKey: getV3PayoutsPayoutIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3PayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3PayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3PayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3PayoutsPayoutIdMutationKey() {
  return ['v3', '/v3/payouts/{payoutId}', 'POST'] as const
}

export function getPostV3PayoutsPayoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.payouts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payouts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayoutsPayoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayoutsPayoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.payouts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payouts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayoutsPayoutIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3PayoutsPayoutIdMutationKey() {
  return ['v3', '/v3/payouts/{payoutId}', 'DELETE'] as const
}

export function getDeleteV3PayoutsPayoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.payouts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payouts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3PayoutsPayoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3PayoutsPayoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.payouts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payouts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3PayoutsPayoutIdMutationOptions<TError, TOnMutateResult>(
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

export function getV3PayoutsPayoutIdPaymentsQueryKey(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v3.payouts>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/payouts/{payoutId}/payments', params, keyArgs] as const
}

export function getV3PayoutsPayoutIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v3.payouts>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PayoutsPayoutIdPaymentsQueryKey>
  >({
    queryKey: getV3PayoutsPayoutIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .payouts(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PayoutsPayoutIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayoutsPayoutIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payouts>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3PayoutsPayoutIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PayoutsPayoutIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PayoutsPayoutIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.payouts>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3PayoutsPayoutIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV3PayoutsPayoutIdQuoteMutationKey() {
  return ['v3', '/v3/payouts/{payoutId}/quote', 'POST'] as const
}

export function getPostV3PayoutsPayoutIdQuoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['quote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.payouts>['quote']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payouts>['quote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayoutsPayoutIdQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts(params).quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayoutsPayoutIdQuote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['quote']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.payouts>['quote']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payouts>['quote']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayoutsPayoutIdQuoteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3PayoutsPayoutIdScheduleMutationKey() {
  return ['v3', '/v3/payouts/{payoutId}/schedule', 'POST'] as const
}

export function getPostV3PayoutsPayoutIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3PayoutsPayoutIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts(params).schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3PayoutsPayoutIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3PayoutsPayoutIdScheduleMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV3PayoutsPayoutIdScheduleMutationKey() {
  return ['v3', '/v3/payouts/{payoutId}/schedule', 'DELETE'] as const
}

export function getDeleteV3PayoutsPayoutIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.payouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3PayoutsPayoutIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.payouts(params).schedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3PayoutsPayoutIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.payouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.payouts>['schedule']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.payouts>['schedule']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3PayoutsPayoutIdScheduleMutationOptions<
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

export function getV3SourceAccountsQueryKey(
  options?: Parameters<typeof client.v3.sourceAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/sourceAccounts', keyArgs] as const
}

export function getV3SourceAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.sourceAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3SourceAccountsQueryKey>
  >({
    queryKey: getV3SourceAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.sourceAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3SourceAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SourceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.sourceAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SourceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3SourceAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.sourceAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SourceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.sourceAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SourceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SourceAccountsSourceAccountIdQueryKey(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
) {
  return ['v3', '/v3/sourceAccounts/{sourceAccountId}', params] as const
}

export function getV3SourceAccountsSourceAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SourceAccountsSourceAccountIdQueryKey>
  >({
    queryKey: getV3SourceAccountsSourceAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .sourceAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3SourceAccountsSourceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SourceAccountsSourceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3SourceAccountsSourceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3SourceAccountsSourceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SourceAccountsSourceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3SourceAccountsSourceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3SourceAccountsSourceAccountIdMutationKey() {
  return ['v3', '/v3/sourceAccounts/{sourceAccountId}', 'DELETE'] as const
}

export function getDeleteV3SourceAccountsSourceAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3SourceAccountsSourceAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.sourceAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3SourceAccountsSourceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3SourceAccountsSourceAccountIdMutationOptions<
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

export function getPostV3SourceAccountsSourceAccountIdFundingRequestMutationKey() {
  return ['v3', '/v3/sourceAccounts/{sourceAccountId}/fundingRequest', 'POST'] as const
}

export function getPostV3SourceAccountsSourceAccountIdFundingRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SourceAccountsSourceAccountIdFundingRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .sourceAccounts(params)
        .fundingRequest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SourceAccountsSourceAccountIdFundingRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v3.sourceAccounts>['fundingRequest']['post']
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
  const mutationDefaults = getPostV3SourceAccountsSourceAccountIdFundingRequestMutationOptions<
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

export function getPostV3SourceAccountsSourceAccountIdNotificationsMutationKey() {
  return ['v3', '/v3/sourceAccounts/{sourceAccountId}/notifications', 'POST'] as const
}

export function getPostV3SourceAccountsSourceAccountIdNotificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SourceAccountsSourceAccountIdNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .sourceAccounts(params)
        .notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SourceAccountsSourceAccountIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v3.sourceAccounts>['notifications']['post']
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
  const mutationDefaults = getPostV3SourceAccountsSourceAccountIdNotificationsMutationOptions<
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

export function getPostV3SourceAccountsSourceAccountIdTransfersMutationKey() {
  return ['v3', '/v3/sourceAccounts/{sourceAccountId}/transfers', 'POST'] as const
}

export function getPostV3SourceAccountsSourceAccountIdTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.sourceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SourceAccountsSourceAccountIdTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.sourceAccounts(params).transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SourceAccountsSourceAccountIdTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.sourceAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.sourceAccounts>['transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3SourceAccountsSourceAccountIdTransfersMutationOptions<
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

export function getV4PayeesQueryKey(options: Parameters<typeof client.v4.payees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/payees', keyArgs] as const
}

export function getV4PayeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.get>>['error'], null>,
>(options: Parameters<typeof client.v4.payees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4PayeesQueryKey>
  >({
    queryKey: getV4PayeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.payees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4PayeesMutationKey() {
  return ['v4', '/v4/payees', 'POST'] as const
}

export function getPostV4PayeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.payees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.payees.post>[0]
      options?: Parameters<typeof client.v4.payees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PayeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.payees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Payees<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.payees.post>[0]
          options?: Parameters<typeof client.v4.payees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PayeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4PayeesBatchBatchIdQueryKey(
  params: Parameters<typeof client.v4.payees.batch>[0],
) {
  return ['v4', '/v4/payees/batch/{batchId}', params] as const
}

export function getV4PayeesBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.batch>[0],
  options?: Parameters<ReturnType<typeof client.v4.payees.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PayeesBatchBatchIdQueryKey>
  >({
    queryKey: getV4PayeesBatchBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.payees
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PayeesBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.batch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PayeesBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PayeesBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.batch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PayeesBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PayeesDeltasQueryKey(
  options: Parameters<typeof client.v4.payees.deltas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/payees/deltas', keyArgs] as const
}

export function getV4PayeesDeltasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>['error'], null>,
>(options: Parameters<typeof client.v4.payees.deltas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4PayeesDeltasQueryKey>
  >({
    queryKey: getV4PayeesDeltasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.payees.deltas.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PayeesDeltas<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payees.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4PayeesDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PayeesDeltas<
  TData = Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payees.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payees.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4PayeesDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PayeesPayorsPayorIdInvitationStatusQueryKey(
  params: Parameters<typeof client.v4.payees.payors>[0],
  options?: Parameters<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/payees/payors/{payorId}/invitationStatus', params, keyArgs] as const
}

export function getV4PayeesPayorsPayorIdInvitationStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.payors>[0],
  options?: Parameters<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PayeesPayorsPayorIdInvitationStatusQueryKey>
  >({
    queryKey: getV4PayeesPayorsPayorIdInvitationStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.payees
        .payors(params)
        .invitationStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PayeesPayorsPayorIdInvitationStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.payors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesPayorsPayorIdInvitationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PayeesPayorsPayorIdInvitationStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PayeesPayorsPayorIdInvitationStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.payees.payors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesPayorsPayorIdInvitationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees.payors>['invitationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PayeesPayorsPayorIdInvitationStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PayeesPayeeIdQueryKey(
  params: Parameters<typeof client.v4.payees>[0],
  options?: Parameters<ReturnType<typeof client.v4.payees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/payees/{payeeId}', params, keyArgs] as const
}

export function getV4PayeesPayeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: Parameters<ReturnType<typeof client.v4.payees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PayeesPayeeIdQueryKey>
  >({
    queryKey: getV4PayeesPayeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .payees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4PayeesPayeeIdMutationKey() {
  return ['v4', '/v4/payees/{payeeId}', 'DELETE'] as const
}

export function getDeleteV4PayeesPayeeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.payees>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.payees>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4PayeesPayeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.payees(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4PayeesPayeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.payees>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.payees>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4PayeesPayeeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4PayeesPayeeIdInviteMutationKey() {
  return ['v4', '/v4/payees/{payeeId}/invite', 'POST'] as const
}

export function getPostV4PayeesPayeeIdInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.payees>['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.payees>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PayeesPayeeIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.payees(params).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PayeesPayeeIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.payees>['invite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.payees>['invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PayeesPayeeIdInviteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4PayeesPayeeIdPayeeDetailsUpdateMutationKey() {
  return ['v4', '/v4/payees/{payeeId}/payeeDetailsUpdate', 'POST'] as const
}

export function getPostV4PayeesPayeeIdPayeeDetailsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PayeesPayeeIdPayeeDetailsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.payees(params).payeeDetailsUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PayeesPayeeIdPayeeDetailsUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.payees>['payeeDetailsUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PayeesPayeeIdPayeeDetailsUpdateMutationOptions<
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

export function getPostV4PayeesPayeeIdRemoteIdUpdateMutationKey() {
  return ['v4', '/v4/payees/{payeeId}/remoteIdUpdate', 'POST'] as const
}

export function getPostV4PayeesPayeeIdRemoteIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.payees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PayeesPayeeIdRemoteIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.payees(params).remoteIdUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PayeesPayeeIdRemoteIdUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.payees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.payees>['remoteIdUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PayeesPayeeIdRemoteIdUpdateMutationOptions<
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

export function getV4PaymentauditFundingsQueryKey(
  options: Parameters<typeof client.v4.paymentaudit.fundings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/fundings', keyArgs] as const
}

export function getV4PaymentauditFundingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>['error'], null>,
>(options: Parameters<typeof client.v4.paymentaudit.fundings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditFundingsQueryKey>
  >({
    queryKey: getV4PaymentauditFundingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit.fundings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.paymentaudit.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4PaymentauditFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditFundings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.fundings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.paymentaudit.fundings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4PaymentauditFundingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PaymentauditPaymentsQueryKey(
  options?: Parameters<typeof client.v4.paymentaudit.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/payments', keyArgs] as const
}

export function getV4PaymentauditPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.paymentaudit.payments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditPaymentsQueryKey>
  >({
    queryKey: getV4PaymentauditPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PaymentauditPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PaymentauditPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PaymentauditPaymentsPaymentIdQueryKey(
  params: Parameters<typeof client.v4.paymentaudit.payments>[0],
  options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/payments/{paymentId}', params, keyArgs] as const
}

export function getV4PaymentauditPaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payments>[0],
  options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditPaymentsPaymentIdQueryKey>
  >({
    queryKey: getV4PaymentauditPaymentsPaymentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PaymentauditPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PaymentauditPaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PaymentauditPayoutStatisticsQueryKey(
  options?: Parameters<typeof client.v4.paymentaudit.payoutStatistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/payoutStatistics', keyArgs] as const
}

export function getV4PaymentauditPayoutStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.paymentaudit.payoutStatistics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditPayoutStatisticsQueryKey>
  >({
    queryKey: getV4PaymentauditPayoutStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit.payoutStatistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditPayoutStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payoutStatistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PaymentauditPayoutStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditPayoutStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payoutStatistics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payoutStatistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PaymentauditPayoutStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PaymentauditPayoutsQueryKey(
  options?: Parameters<typeof client.v4.paymentaudit.payouts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/payouts', keyArgs] as const
}

export function getV4PaymentauditPayoutsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.paymentaudit.payouts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditPayoutsQueryKey>
  >({
    queryKey: getV4PaymentauditPayoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditPayouts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PaymentauditPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditPayouts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.payouts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PaymentauditPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PaymentauditPayoutsPayoutIdQueryKey(
  params: Parameters<typeof client.v4.paymentaudit.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/payouts/{payoutId}', params, keyArgs] as const
}

export function getV4PaymentauditPayoutsPayoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditPayoutsPayoutIdQueryKey>
  >({
    queryKey: getV4PaymentauditPayoutsPayoutIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PaymentauditPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditPayoutsPayoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.paymentaudit.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditPayoutsPayoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.paymentaudit.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PaymentauditPayoutsPayoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PaymentauditTransactionsQueryKey(
  options?: Parameters<typeof client.v4.paymentaudit.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/paymentaudit/transactions', keyArgs] as const
}

export function getV4PaymentauditTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.paymentaudit.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentauditTransactionsQueryKey>
  >({
    queryKey: getV4PaymentauditTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.paymentaudit.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentauditTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PaymentauditTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PaymentauditTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.paymentaudit.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentauditTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.paymentaudit.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PaymentauditTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PaymentsDeltasQueryKey(
  options: Parameters<typeof client.v4.payments.deltas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/payments/deltas', keyArgs] as const
}

export function getV4PaymentsDeltasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.payments.deltas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>['error'], null>,
>(options: Parameters<typeof client.v4.payments.deltas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4PaymentsDeltasQueryKey>
  >({
    queryKey: getV4PaymentsDeltasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.payments.deltas.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PaymentsDeltas<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.payments.deltas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentsDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payments.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4PaymentsDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PaymentsDeltas<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.payments.deltas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.payments.deltas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PaymentsDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.payments.deltas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4PaymentsDeltasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
