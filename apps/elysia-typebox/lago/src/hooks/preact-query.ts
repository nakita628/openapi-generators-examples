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

export function getActivityLogsKey() {
  return ['activity_logs'] as const
}

export function getAddOnsKey() {
  return ['add_ons'] as const
}

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getApiLogsKey() {
  return ['api_logs'] as const
}

export function getAppliedCouponsKey() {
  return ['applied_coupons'] as const
}

export function getBillableMetricsKey() {
  return ['billable_metrics'] as const
}

export function getBillingEntitiesKey() {
  return ['billing_entities'] as const
}

export function getCouponsKey() {
  return ['coupons'] as const
}

export function getCreditNotesKey() {
  return ['credit_notes'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeaturesKey() {
  return ['features'] as const
}

export function getFeesKey() {
  return ['fees'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getOrderFormsKey() {
  return ['order_forms'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPaymentReceiptsKey() {
  return ['payment_receipts'] as const
}

export function getPaymentRequestsKey() {
  return ['payment_requests'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getQuoteVersionsKey() {
  return ['quote_versions'] as const
}

export function getQuotesKey() {
  return ['quotes'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTaxesKey() {
  return ['taxes'] as const
}

export function getUsageAttributionTypesKey() {
  return ['usage_attribution_types'] as const
}

export function getWalletTransactionsKey() {
  return ['wallet_transactions'] as const
}

export function getWalletsKey() {
  return ['wallets'] as const
}

export function getWebhookEndpointsKey() {
  return ['webhook_endpoints'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getBillingEntitiesQueryKey() {
  return ['billing_entities', '/billing_entities'] as const
}

export function getBillingEntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(options?: Parameters<typeof client.billing_entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingEntitiesQueryKey>
  >({
    queryKey: getBillingEntitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingEntities<
  TData = Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingEntities<
  TData = Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBillingEntitiesMutationKey() {
  return ['billing_entities', '/billing_entities', 'POST'] as const
}

export function getPostBillingEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing_entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing_entities.post>[0]
      options?: Parameters<typeof client.billing_entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing_entities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing_entities.post>[0]
          options?: Parameters<typeof client.billing_entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingEntitiesCodeQueryKey(
  params: Parameters<typeof client.billing_entities>[0],
) {
  return ['billing_entities', '/billing_entities/{code}', params] as const
}

export function getBillingEntitiesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingEntitiesCodeQueryKey>
  >({
    queryKey: getBillingEntitiesCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .billing_entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingEntitiesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingEntitiesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingEntitiesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingEntitiesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingEntitiesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingEntitiesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBillingEntitiesCodeMutationKey() {
  return ['billing_entities', '/billing_entities/{code}', 'PUT'] as const
}

export function getPutBillingEntitiesCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing_entities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.billing_entities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingEntitiesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_entities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingEntitiesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing_entities>['put']>[0]
          options?: Parameters<ReturnType<typeof client.billing_entities>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingEntitiesCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActivityLogsQueryKey(options?: Parameters<typeof client.activity_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity_logs', '/activity_logs', keyArgs] as const
}

export function getActivityLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.activity_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivityLogsQueryKey>
  >({
    queryKey: getActivityLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActivityLogsActivityIdQueryKey(
  params: Parameters<typeof client.activity_logs>[0],
) {
  return ['activity_logs', '/activity_logs/{activity_id}', params] as const
}

export function getActivityLogsActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activity_logs>[0],
  options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActivityLogsActivityIdQueryKey>
  >({
    queryKey: getActivityLogsActivityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .activity_logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActivityLogsActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activity_logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActivityLogsActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getActivityLogsActivityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActivityLogsActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activity_logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActivityLogsActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActivityLogsActivityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddOnsQueryKey(options?: Parameters<typeof client.add_ons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['add_ons', '/add_ons', keyArgs] as const
}

export function getAddOnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(options?: Parameters<typeof client.add_ons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddOnsQueryKey>
  >({
    queryKey: getAddOnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.add_ons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAddOns<
  TData = Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddOnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.add_ons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddOnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddOns<
  TData = Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddOnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.add_ons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddOnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAddOnsMutationKey() {
  return ['add_ons', '/add_ons', 'POST'] as const
}

export function getPostAddOnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.add_ons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.add_ons.post>[0]
      options?: Parameters<typeof client.add_ons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddOnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.add_ons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddOns<
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.add_ons.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.add_ons.post>[0]
          options?: Parameters<typeof client.add_ons.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddOnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAddOnsCodeQueryKey(params: Parameters<typeof client.add_ons>[0]) {
  return ['add_ons', '/add_ons/{code}', params] as const
}

export function getAddOnsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddOnsCodeQueryKey>
  >({
    queryKey: getAddOnsCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .add_ons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddOnsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddOnsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddOnsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddOnsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddOnsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddOnsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAddOnsCodeMutationKey() {
  return ['add_ons', '/add_ons/{code}', 'PUT'] as const
}

export function getPutAddOnsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.add_ons>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.add_ons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.add_ons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAddOnsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.add_ons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.add_ons>['put']>[0]
          options?: Parameters<ReturnType<typeof client.add_ons>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAddOnsCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAddOnsCodeMutationKey() {
  return ['add_ons', '/add_ons/{code}', 'DELETE'] as const
}

export function getDeleteAddOnsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.add_ons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.add_ons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.add_ons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddOnsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.add_ons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.add_ons>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.add_ons>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAddOnsCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLogsQueryKey(options?: Parameters<typeof client.api_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_logs', '/api_logs', keyArgs] as const
}

export function getApiLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.api_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogsQueryKey>
  >({
    queryKey: getApiLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLogsRequestIdQueryKey(params: Parameters<typeof client.api_logs>[0]) {
  return ['api_logs', '/api_logs/{request_id}', params] as const
}

export function getApiLogsRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_logs>[0],
  options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogsRequestIdQueryKey>
  >({
    queryKey: getApiLogsRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLogsRequestIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLogsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLogsRequestIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsGrossRevenueQueryKey(
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/gross_revenue', keyArgs] as const
}

export function getAnalyticsGrossRevenueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.gross_revenue.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsGrossRevenueQueryKey>
  >({
    queryKey: getAnalyticsGrossRevenueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.gross_revenue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsGrossRevenue<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsGrossRevenueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.gross_revenue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsGrossRevenueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsGrossRevenue<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsGrossRevenueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.gross_revenue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsGrossRevenueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsInvoiceCollectionQueryKey(
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoice_collection', keyArgs] as const
}

export function getAnalyticsInvoiceCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.analytics.invoice_collection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsInvoiceCollectionQueryKey>
  >({
    queryKey: getAnalyticsInvoiceCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.invoice_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsInvoiceCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsInvoiceCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoice_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsInvoiceCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsInvoiceCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsInvoiceCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoice_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsInvoiceCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsInvoicedUsageQueryKey(
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoiced_usage', keyArgs] as const
}

export function getAnalyticsInvoicedUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsInvoicedUsageQueryKey>
  >({
    queryKey: getAnalyticsInvoicedUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.invoiced_usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsInvoicedUsage<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsInvoicedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsInvoicedUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsInvoicedUsage<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsInvoicedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsInvoicedUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsMrrQueryKey(options?: Parameters<typeof client.analytics.mrr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/mrr', keyArgs] as const
}

export function getAnalyticsMrrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.mrr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsMrrQueryKey>
  >({
    queryKey: getAnalyticsMrrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.mrr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsMrr<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsMrrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.mrr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsMrrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsMrr<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsMrrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.mrr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsMrrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsOverdueBalanceQueryKey(
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/overdue_balance', keyArgs] as const
}

export function getAnalyticsOverdueBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.overdue_balance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsOverdueBalanceQueryKey>
  >({
    queryKey: getAnalyticsOverdueBalanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.overdue_balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsOverdueBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsOverdueBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.overdue_balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsOverdueBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsOverdueBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsOverdueBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.overdue_balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsOverdueBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsUsageQueryKey(
  options?: Parameters<typeof client.analytics.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/usage', keyArgs] as const
}

export function getAnalyticsUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsUsageQueryKey>
  >({
    queryKey: getAnalyticsUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppliedCouponsQueryKey(
  options?: Parameters<typeof client.applied_coupons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applied_coupons', '/applied_coupons', keyArgs] as const
}

export function getAppliedCouponsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(options?: Parameters<typeof client.applied_coupons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppliedCouponsQueryKey>
  >({
    queryKey: getAppliedCouponsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.applied_coupons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppliedCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppliedCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applied_coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppliedCouponsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppliedCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppliedCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applied_coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppliedCouponsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppliedCouponsMutationKey() {
  return ['applied_coupons', '/applied_coupons', 'POST'] as const
}

export function getPostAppliedCouponsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applied_coupons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applied_coupons.post>[0]
      options?: Parameters<typeof client.applied_coupons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppliedCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applied_coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppliedCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.applied_coupons.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.applied_coupons.post>[0]
          options?: Parameters<typeof client.applied_coupons.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppliedCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillableMetricsQueryKey(
  options?: Parameters<typeof client.billable_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billable_metrics', '/billable_metrics', keyArgs] as const
}

export function getBillableMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.billable_metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillableMetricsQueryKey>
  >({
    queryKey: getBillableMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billable_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillableMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillableMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billable_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillableMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillableMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillableMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billable_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillableMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBillableMetricsMutationKey() {
  return ['billable_metrics', '/billable_metrics', 'POST'] as const
}

export function getPostBillableMetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billable_metrics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billable_metrics.post>[0]
      options?: Parameters<typeof client.billable_metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillableMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billable_metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillableMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billable_metrics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billable_metrics.post>[0]
          options?: Parameters<typeof client.billable_metrics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillableMetricsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillableMetricsEvaluateExpressionMutationKey() {
  return ['billable_metrics', '/billable_metrics/evaluate_expression', 'POST'] as const
}

export function getPostBillableMetricsEvaluateExpressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.billable_metrics.evaluate_expression.post>[0]
      options?: Parameters<typeof client.billable_metrics.evaluate_expression.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillableMetricsEvaluateExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billable_metrics.evaluate_expression.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillableMetricsEvaluateExpression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.billable_metrics.evaluate_expression.post>[0]
          options?: Parameters<typeof client.billable_metrics.evaluate_expression.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillableMetricsEvaluateExpressionMutationOptions<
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

export function getBillableMetricsCodeQueryKey(
  params: Parameters<typeof client.billable_metrics>[0],
) {
  return ['billable_metrics', '/billable_metrics/{code}', params] as const
}

export function getBillableMetricsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillableMetricsCodeQueryKey>
  >({
    queryKey: getBillableMetricsCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .billable_metrics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillableMetricsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillableMetricsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillableMetricsCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillableMetricsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillableMetricsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillableMetricsCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBillableMetricsCodeMutationKey() {
  return ['billable_metrics', '/billable_metrics/{code}', 'PUT'] as const
}

export function getPutBillableMetricsCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billable_metrics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billable_metrics>['put']>[0]
      options?: Parameters<ReturnType<typeof client.billable_metrics>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillableMetricsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billable_metrics(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billable_metrics>['put']>[0]
          options?: Parameters<ReturnType<typeof client.billable_metrics>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillableMetricsCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBillableMetricsCodeMutationKey() {
  return ['billable_metrics', '/billable_metrics/{code}', 'DELETE'] as const
}

export function getDeleteBillableMetricsCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billable_metrics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBillableMetricsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billable_metrics(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBillableMetricsCodeMutationOptions<TError, TOnMutateResult>(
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

export function getFeaturesQueryKey(options?: Parameters<typeof client.features.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['features', '/features', keyArgs] as const
}

export function getFeaturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(options?: Parameters<typeof client.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeaturesQueryKey>
  >({
    queryKey: getFeaturesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFeaturesMutationKey() {
  return ['features', '/features', 'POST'] as const
}

export function getPostFeaturesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.features.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.features.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.features.post>[0]
      options?: Parameters<typeof client.features.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.features.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.features.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.features.post>[0]
          options?: Parameters<typeof client.features.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeaturesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeaturesCodeQueryKey(params: Parameters<typeof client.features>[0]) {
  return ['features', '/features/{code}', params] as const
}

export function getFeaturesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: Parameters<ReturnType<typeof client.features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeaturesCodeQueryKey>
  >({
    queryKey: getFeaturesCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeaturesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeaturesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeaturesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeaturesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFeaturesCodeMutationKey() {
  return ['features', '/features/{code}', 'PUT'] as const
}

export function getPutFeaturesCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.features>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.features>['put']>[0]
      options?: Parameters<ReturnType<typeof client.features>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeaturesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.features(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeaturesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.features>['put']>[0]
          options?: Parameters<ReturnType<typeof client.features>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeaturesCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeaturesCodeMutationKey() {
  return ['features', '/features/{code}', 'DELETE'] as const
}

export function getDeleteFeaturesCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.features>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.features>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeaturesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.features(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeaturesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.features>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.features>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFeaturesCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeaturesCodePrivilegesPrivilegeCodeMutationKey() {
  return ['features', '/features/{code}/privileges/{privilege_code}', 'DELETE'] as const
}

export function getDeleteFeaturesCodePrivilegesPrivilegeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.features>[0],
  params2: Parameters<ReturnType<typeof client.features>['privileges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeaturesCodePrivilegesPrivilegeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .features(params)
        .privileges(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeaturesCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.features>[0],
  params2: Parameters<ReturnType<typeof client.features>['privileges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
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
  const mutationDefaults = getDeleteFeaturesCodePrivilegesPrivilegeCodeMutationOptions<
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

export function getCouponsQueryKey(options?: Parameters<typeof client.coupons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coupons', '/coupons', keyArgs] as const
}

export function getCouponsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(options?: Parameters<typeof client.coupons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCouponsQueryKey>
  >({
    queryKey: getCouponsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.coupons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCouponsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCouponsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCouponsMutationKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function getPostCouponsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.coupons.post>[0]
      options?: Parameters<typeof client.coupons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.coupons.post>[0]
          options?: Parameters<typeof client.coupons.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCouponsCodeQueryKey(params: Parameters<typeof client.coupons>[0]) {
  return ['coupons', '/coupons/{code}', params] as const
}

export function getCouponsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: Parameters<ReturnType<typeof client.coupons>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCouponsCodeQueryKey>
  >({
    queryKey: getCouponsCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .coupons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCouponsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCouponsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCouponsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCouponsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCouponsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCouponsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCouponsCodeMutationKey() {
  return ['coupons', '/coupons/{code}', 'PUT'] as const
}

export function getPutCouponsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.coupons>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCouponsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
          options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCouponsCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCouponsCodeMutationKey() {
  return ['coupons', '/coupons/{code}', 'DELETE'] as const
}

export function getDeleteCouponsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.coupons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.coupons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.coupons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCouponsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.coupons>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.coupons>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCouponsCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCreditNotesQueryKey(options?: Parameters<typeof client.credit_notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credit_notes', '/credit_notes', keyArgs] as const
}

export function getCreditNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(options?: Parameters<typeof client.credit_notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesQueryKey>
  >({
    queryKey: getCreditNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credit_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCreditNotesMutationKey() {
  return ['credit_notes', '/credit_notes', 'POST'] as const
}

export function getPostCreditNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit_notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit_notes.post>[0]
      options?: Parameters<typeof client.credit_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.credit_notes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.credit_notes.post>[0]
          options?: Parameters<typeof client.credit_notes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCreditNotesLagoIdQueryKey(params: Parameters<typeof client.credit_notes>[0]) {
  return ['credit_notes', '/credit_notes/{lago_id}', params] as const
}

export function getCreditNotesLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreditNotesLagoIdQueryKey>
  >({
    queryKey: getCreditNotesLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .credit_notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCreditNotesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCreditNotesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCreditNotesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCreditNotesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCreditNotesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCreditNotesLagoIdMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}', 'PUT'] as const
}

export function getPutCreditNotesLagoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credit_notes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreditNotesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.credit_notes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreditNotesLagoIdDownloadMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/download', 'POST'] as const
}

export function getPostCreditNotesLagoIdDownloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesLagoIdDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreditNotesLagoIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesLagoIdDownloadMutationOptions<TError, TOnMutateResult>(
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

export function getPostCreditNotesLagoIdDownloadXmlMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/download_xml', 'POST'] as const
}

export function getPostCreditNotesLagoIdDownloadXmlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesLagoIdDownloadXmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).download_xml.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreditNotesLagoIdDownloadXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesLagoIdDownloadXmlMutationOptions<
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

export function getPostCreditNotesEstimateMutationKey() {
  return ['credit_notes', '/credit_notes/estimate', 'POST'] as const
}

export function getPostCreditNotesEstimateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credit_notes.estimate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credit_notes.estimate.post>[0]
      options?: Parameters<typeof client.credit_notes.estimate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes.estimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreditNotesEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.credit_notes.estimate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.credit_notes.estimate.post>[0]
          options?: Parameters<typeof client.credit_notes.estimate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesEstimateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreditNotesLagoIdVoidMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/void', 'PUT'] as const
}

export function getPutCreditNotesLagoIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreditNotesLagoIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).void.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreditNotesLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreditNotesLagoIdVoidMutationOptions<TError, TOnMutateResult>(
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

export function getPostCreditNotesLagoIdMetadataMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'POST'] as const
}

export function getPostCreditNotesLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreditNotesLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreditNotesLagoIdMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCreditNotesLagoIdMetadataMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'DELETE'] as const
}

export function getDeleteCreditNotesLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCreditNotesLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCreditNotesLagoIdMetadataMutationOptions<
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

export function getPatchCreditNotesLagoIdMetadataMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'PATCH'] as const
}

export function getPatchCreditNotesLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credit_notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCreditNotesLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credit_notes(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCreditNotesLagoIdMetadataMutationOptions<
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

export function getDeleteCreditNotesLagoIdMetadataKeyMutationKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata/{key}', 'DELETE'] as const
}

export function getDeleteCreditNotesLagoIdMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  params2: Parameters<ReturnType<typeof client.credit_notes>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCreditNotesLagoIdMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .credit_notes(params)
        .metadata(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCreditNotesLagoIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.credit_notes>[0],
  params2: Parameters<ReturnType<typeof client.credit_notes>['metadata']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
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
  const mutationDefaults = getDeleteCreditNotesLagoIdMetadataKeyMutationOptions<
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

export function getCustomersQueryKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function getCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersQueryKey>
  >({
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomersMutationKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function getPostCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.customers.post>[0]
          options?: Parameters<typeof client.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{external_customer_id}', params] as const
}

export function getCustomersExternalCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCustomersExternalCustomerIdMutationKey() {
  return ['customers', '/customers/{external_customer_id}', 'DELETE'] as const
}

export function getDeleteCustomersExternalCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomersExternalCustomerIdMutationOptions<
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

export function getCustomersExternalCustomerIdAppliedCouponsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/applied_coupons',
    params,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdAppliedCouponsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdAppliedCouponsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdAppliedCouponsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .applied_coupons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdAppliedCoupons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdAppliedCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdAppliedCouponsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdAppliedCoupons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdAppliedCouponsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdAppliedCouponsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/applied_coupons/{applied_coupon_id}',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['applied_coupons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .applied_coupons(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['applied_coupons']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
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
    getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdMutationOptions<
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

export function getCustomersExternalCustomerIdCreditNotesQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/credit_notes', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdCreditNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdCreditNotesQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdCreditNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .credit_notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdCreditNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdCreditNotesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdCreditNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdCreditNotesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdInvoicesQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/invoices', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdInvoicesQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPaymentsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/payments', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdPaymentsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPaymentRequestsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_requests',
    params,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPaymentRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdPaymentRequestsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdPaymentRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .payment_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdPaymentRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdPaymentRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdPaymentRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdPaymentRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPortalUrlQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{external_customer_id}/portal_url', params] as const
}

export function getCustomersExternalCustomerIdPortalUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdPortalUrlQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdPortalUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .portal_url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdPortalUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPortalUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdPortalUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdPortalUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPortalUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdPortalUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdSubscriptionsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/subscriptions', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdSubscriptionsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdWalletsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/wallets', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdWalletsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdWalletsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdWalletsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .wallets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdWallets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdWalletsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdWallets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdWalletsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCustomersExternalCustomerIdWalletsMutationKey() {
  return ['customers', '/customers/{external_customer_id}/wallets', 'POST'] as const
}

export function getPostCustomersExternalCustomerIdWalletsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersExternalCustomerIdWalletsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).wallets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersExternalCustomerIdWallets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersExternalCustomerIdWalletsMutationOptions<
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

export function getCustomersExternalCustomerIdWalletsCodeQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', params, params2] as const
}

export function getCustomersExternalCustomerIdWalletsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdWalletsCodeQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdWalletsCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdWalletsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdWalletsCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdWalletsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdWalletsCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersExternalCustomerIdWalletsCodeMutationKey() {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', 'PUT'] as const
}

export function getPutCustomersExternalCustomerIdWalletsCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersExternalCustomerIdWalletsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).wallets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomersExternalCustomerIdWalletsCodeMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdWalletsCodeMutationKey() {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', 'DELETE'] as const
}

export function getDeleteCustomersExternalCustomerIdWalletsCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdWalletsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).wallets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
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
  const mutationDefaults = getDeleteCustomersExternalCustomerIdWalletsCodeMutationOptions<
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

export function getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'POST',
  ] as const
}

export function getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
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
    getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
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
    getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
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

export function getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'PATCH',
  ] as const
}

export function getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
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
    getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata/{key}',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .metadata(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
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
    getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyMutationOptions<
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

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    'POST',
  ] as const
}

export function getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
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
  const mutationDefaults = getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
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
    getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsMutationOptions<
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

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
) {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    params,
    params2,
    params3,
  ] as const
}

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    'PUT',
  ] as const
}

export function getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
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
    getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .wallets(params2)
        .alerts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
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
    getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeMutationOptions<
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

export function getCustomersExternalCustomerIdCurrentUsageQueryKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/current_usage', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdCurrentUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdCurrentUsageQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdCurrentUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .current_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdCurrentUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdCurrentUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCustomersExternalCustomerIdCurrentUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdCurrentUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdCurrentUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdCurrentUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdProjectedUsageQueryKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/projected_usage',
    params,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdProjectedUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdProjectedUsageQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdProjectedUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .projected_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdProjectedUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdProjectedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCustomersExternalCustomerIdProjectedUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdProjectedUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdProjectedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdProjectedUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPastUsageQueryKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/past_usage', params, keyArgs] as const
}

export function getCustomersExternalCustomerIdPastUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdPastUsageQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdPastUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .past_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdPastUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPastUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCustomersExternalCustomerIdPastUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdPastUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPastUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdPastUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdAttributedUsageQueryKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/attributed_usage',
    params,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdAttributedUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdAttributedUsageQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdAttributedUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .attributed_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdAttributedUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdAttributedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCustomersExternalCustomerIdAttributedUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdAttributedUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdAttributedUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdAttributedUsageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCustomersExternalCustomerIdCheckoutUrlMutationKey() {
  return ['customers', '/customers/{external_customer_id}/checkout_url', 'POST'] as const
}

export function getPostCustomersExternalCustomerIdCheckoutUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersExternalCustomerIdCheckoutUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(params).checkout_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersExternalCustomerIdCheckoutUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[0]
          options?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomersExternalCustomerIdCheckoutUrlMutationOptions<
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

export function getCustomersExternalCustomerIdPaymentMethodsQueryKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods',
    params,
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersExternalCustomerIdPaymentMethodsQueryKey>
  >({
    queryKey: getCustomersExternalCustomerIdPaymentMethodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .payment_methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersExternalCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersExternalCustomerIdPaymentMethodsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersExternalCustomerIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersExternalCustomerIdPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersExternalCustomerIdPaymentMethodsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods/{lago_id}/set_as_default',
    'PUT',
  ] as const
}

export function getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['set_as_default']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.customers>['payment_methods']
          >['set_as_default']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['set_as_default']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['set_as_default']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .payment_methods(params2)
        .set_as_default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['set_as_default']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.customers>['payment_methods']
              >['set_as_default']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.customers>['payment_methods']
            >['set_as_default']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.customers>['payment_methods']
            >['set_as_default']['put']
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
    getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultMutationOptions<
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

export function getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdMutationKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods/{lago_id}',
    'DELETE',
  ] as const
}

export function getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .payment_methods(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersExternalCustomerIdPaymentMethodsLagoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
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
  const mutationDefaults = getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdMutationOptions<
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsBatchMutationKey() {
  return ['events', '/events/batch', 'POST'] as const
}

export function getPostEventsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.batch.post>[0]
      options?: Parameters<typeof client.events.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.batch.post>[0]
          options?: Parameters<typeof client.events.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsEstimateFeesMutationKey() {
  return ['events', '/events/estimate_fees', 'POST'] as const
}

export function getPostEventsEstimateFeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.estimate_fees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.estimate_fees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.estimate_fees.post>[0]
      options?: Parameters<typeof client.events.estimate_fees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEstimateFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.estimate_fees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEstimateFees<
  TError = Exclude<Awaited<ReturnType<typeof client.events.estimate_fees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.events.estimate_fees.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.events.estimate_fees.post>[0]
          options?: Parameters<typeof client.events.estimate_fees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEstimateFeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsEstimateInstantFeesMutationKey() {
  return ['events', '/events/estimate_instant_fees', 'POST'] as const
}

export function getPostEventsEstimateInstantFeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.events.estimate_instant_fees.post>[0]
      options?: Parameters<typeof client.events.estimate_instant_fees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEstimateInstantFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.estimate_instant_fees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEstimateInstantFees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.events.estimate_instant_fees.post>[0]
          options?: Parameters<typeof client.events.estimate_instant_fees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEstimateInstantFeesMutationOptions<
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

export function getPostEventsBatchEstimateInstantFeesMutationKey() {
  return ['events', '/events/batch_estimate_instant_fees', 'POST'] as const
}

export function getPostEventsBatchEstimateInstantFeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.events.batch_estimate_instant_fees.post>[0]
      options?: Parameters<typeof client.events.batch_estimate_instant_fees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsBatchEstimateInstantFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.batch_estimate_instant_fees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsBatchEstimateInstantFees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.events.batch_estimate_instant_fees.post>[0]
          options?: Parameters<typeof client.events.batch_estimate_instant_fees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsBatchEstimateInstantFeesMutationOptions<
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

export function getEventsTransactionIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{transaction_id}', params] as const
}

export function getEventsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsTransactionIdQueryKey>
  >({
    queryKey: getEventsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFeesQueryKey(options?: Parameters<typeof client.fees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fees', '/fees', keyArgs] as const
}

export function getFeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(options?: Parameters<typeof client.fees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeesQueryKey>
  >({
    queryKey: getFeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFees<
  TData = Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFees<
  TData = Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeesLagoIdQueryKey(params: Parameters<typeof client.fees>[0]) {
  return ['fees', '/fees/{lago_id}', params] as const
}

export function getFeesLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: Parameters<ReturnType<typeof client.fees>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeesLagoIdQueryKey>
  >({
    queryKey: getFeesLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFeesLagoIdMutationKey() {
  return ['fees', '/fees/{lago_id}', 'PUT'] as const
}

export function getPutFeesLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fees>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fees>['put']>[0]
      options?: Parameters<ReturnType<typeof client.fees>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeesLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fees(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.fees>['put']>[0]
          options?: Parameters<ReturnType<typeof client.fees>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeesLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeesLagoIdMutationKey() {
  return ['fees', '/fees/{lago_id}', 'DELETE'] as const
}

export function getDeleteFeesLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fees>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fees>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fees>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeesLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fees(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.fees>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.fees>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFeesLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesQueryKey(options?: Parameters<typeof client.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices', keyArgs] as const
}

export function getInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesQueryKey>
  >({
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvoicesMutationKey() {
  return ['invoices', '/invoices', 'POST'] as const
}

export function getPostInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invoices.post>[0]
      options?: Parameters<typeof client.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invoices.post>[0]
          options?: Parameters<typeof client.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesLagoIdQueryKey(params: Parameters<typeof client.invoices>[0]) {
  return ['invoices', '/invoices/{lago_id}', params] as const
}

export function getInvoicesLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesLagoIdQueryKey>
  >({
    queryKey: getInvoicesLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInvoicesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoicesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutInvoicesLagoIdMutationKey() {
  return ['invoices', '/invoices/{lago_id}', 'PUT'] as const
}

export function getPutInvoicesLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvoicesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvoicesLagoIdMutationKey() {
  return ['invoices', '/invoices/{lago_id}', 'DELETE'] as const
}

export function getDeleteInvoicesLagoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvoicesLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvoicesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvoicesLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoicesLagoIdDownloadMutationKey() {
  return ['invoices', '/invoices/{lago_id}/download', 'POST'] as const
}

export function getPostInvoicesLagoIdDownloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdDownloadMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesLagoIdDownloadXmlMutationKey() {
  return ['invoices', '/invoices/{lago_id}/download_xml', 'POST'] as const
}

export function getPostInvoicesLagoIdDownloadXmlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdDownloadXmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).download_xml.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdDownloadXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdDownloadXmlMutationOptions<TError, TOnMutateResult>(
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

export function getPutInvoicesLagoIdFinalizeMutationKey() {
  return ['invoices', '/invoices/{lago_id}/finalize', 'PUT'] as const
}

export function getPutInvoicesLagoIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesLagoIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).finalize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvoicesLagoIdFinalize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesLagoIdFinalizeMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesLagoIdLoseDisputeMutationKey() {
  return ['invoices', '/invoices/{lago_id}/lose_dispute', 'POST'] as const
}

export function getPostInvoicesLagoIdLoseDisputeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdLoseDisputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).lose_dispute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdLoseDispute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdLoseDisputeMutationOptions<TError, TOnMutateResult>(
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

export function getPutInvoicesLagoIdRefreshMutationKey() {
  return ['invoices', '/invoices/{lago_id}/refresh', 'PUT'] as const
}

export function getPutInvoicesLagoIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesLagoIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).refresh.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvoicesLagoIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvoicesLagoIdRefreshMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesLagoIdRetryMutationKey() {
  return ['invoices', '/invoices/{lago_id}/retry', 'POST'] as const
}

export function getPostInvoicesLagoIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdRetryMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesLagoIdPaymentUrlMutationKey() {
  return ['invoices', '/invoices/{lago_id}/payment_url', 'POST'] as const
}

export function getPostInvoicesLagoIdPaymentUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdPaymentUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).payment_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdPaymentUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdPaymentUrlMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesPreviewMutationKey() {
  return ['invoices', '/invoices/preview', 'POST'] as const
}

export function getPostInvoicesPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invoices.preview.post>[0]
      options?: Parameters<typeof client.invoices.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invoices.preview.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invoices.preview.post>[0]
          options?: Parameters<typeof client.invoices.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoicesLagoIdRetryPaymentMutationKey() {
  return ['invoices', '/invoices/{lago_id}/retry_payment', 'POST'] as const
}

export function getPostInvoicesLagoIdRetryPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdRetryPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).retry_payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdRetryPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdRetryPaymentMutationOptions<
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

export function getPostInvoicesLagoIdVoidMutationKey() {
  return ['invoices', '/invoices/{lago_id}/void', 'POST'] as const
}

export function getPostInvoicesLagoIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesLagoIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoicesLagoIdVoidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrderFormsQueryKey(options?: Parameters<typeof client.order_forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order_forms', '/order_forms', keyArgs] as const
}

export function getOrderFormsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(options?: Parameters<typeof client.order_forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrderFormsQueryKey>
  >({
    queryKey: getOrderFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.order_forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrderForms<
  TData = Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrderForms<
  TData = Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrderFormsLagoIdQueryKey(params: Parameters<typeof client.order_forms>[0]) {
  return ['order_forms', '/order_forms/{lago_id}', params] as const
}

export function getOrderFormsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderFormsLagoIdQueryKey>
  >({
    queryKey: getOrderFormsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .order_forms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrderFormsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFormsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderFormsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrderFormsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFormsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderFormsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrderFormsLagoIdMarkAsSignedMutationKey() {
  return ['order_forms', '/order_forms/{lago_id}/mark_as_signed', 'POST'] as const
}

export function getPostOrderFormsLagoIdMarkAsSignedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.order_forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[0]
      options?: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderFormsLagoIdMarkAsSignedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.order_forms(params).mark_as_signed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrderFormsLagoIdMarkAsSigned<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[0]
          options?: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrderFormsLagoIdMarkAsSignedMutationOptions<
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

export function getPostOrderFormsLagoIdVoidMutationKey() {
  return ['order_forms', '/order_forms/{lago_id}/void', 'POST'] as const
}

export function getPostOrderFormsLagoIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.order_forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderFormsLagoIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.order_forms(params).void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrderFormsLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[0]
          options?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrderFormsLagoIdVoidMutationOptions<TError, TOnMutateResult>(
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

export function getOrdersQueryKey(options?: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders', keyArgs] as const
}

export function getOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersQueryKey>
  >({
    queryKey: getOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrdersLagoIdQueryKey(params: Parameters<typeof client.orders>[0]) {
  return ['orders', '/orders/{lago_id}', params] as const
}

export function getOrdersLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersLagoIdQueryKey>
  >({
    queryKey: getOrdersLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrdersLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrdersLagoIdExecuteMutationKey() {
  return ['orders', '/orders/{lago_id}/execute', 'POST'] as const
}

export function getPostOrdersLagoIdExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersLagoIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersLagoIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orders>['execute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['execute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersLagoIdExecuteMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsQueryKey() {
  return ['organizations', '/organizations'] as const
}

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'PUT'] as const
}

export function getPutOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.put>[0]
      options?: Parameters<typeof client.organizations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.put>[0]
          options?: Parameters<typeof client.organizations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentReceiptsQueryKey(
  options?: Parameters<typeof client.payment_receipts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_receipts', '/payment_receipts', keyArgs] as const
}

export function getPaymentReceiptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(options?: Parameters<typeof client.payment_receipts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentReceiptsQueryKey>
  >({
    queryKey: getPaymentReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPaymentReceiptsLagoIdQueryKey(
  params: Parameters<typeof client.payment_receipts>[0],
) {
  return ['payment_receipts', '/payment_receipts/{lago_id}', params] as const
}

export function getPaymentReceiptsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_receipts>[0],
  options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentReceiptsLagoIdQueryKey>
  >({
    queryKey: getPaymentReceiptsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_receipts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentReceiptsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_receipts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentReceiptsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentReceiptsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentReceiptsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_receipts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentReceiptsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentReceiptsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPaymentRequestsQueryKey(
  options?: Parameters<typeof client.payment_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_requests', '/payment_requests', keyArgs] as const
}

export function getPaymentRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.payment_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentRequestsQueryKey>
  >({
    queryKey: getPaymentRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentRequests<
  TData = Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentRequests<
  TData = Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPaymentRequestsMutationKey() {
  return ['payment_requests', '/payment_requests', 'POST'] as const
}

export function getPostPaymentRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment_requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment_requests.post>[0]
      options?: Parameters<typeof client.payment_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.payment_requests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.payment_requests.post>[0]
          options?: Parameters<typeof client.payment_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentRequestsLagoIdQueryKey(
  params: Parameters<typeof client.payment_requests>[0],
) {
  return ['payment_requests', '/payment_requests/{lago_id}', params] as const
}

export function getPaymentRequestsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_requests>[0],
  options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentRequestsLagoIdQueryKey>
  >({
    queryKey: getPaymentRequestsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentRequestsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentRequestsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentRequestsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentRequestsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentRequestsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentRequestsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPaymentsQueryKey(options?: Parameters<typeof client.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payments', '/payments', keyArgs] as const
}

export function getPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsQueryKey>
  >({
    queryKey: getPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayments<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayments<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPaymentsMutationKey() {
  return ['payments', '/payments', 'POST'] as const
}

export function getPostPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.post>[0]
      options?: Parameters<typeof client.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.payments.post>[0]
          options?: Parameters<typeof client.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentsLagoIdQueryKey(params: Parameters<typeof client.payments>[0]) {
  return ['payments', '/payments/{lago_id}', params] as const
}

export function getPaymentsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: Parameters<ReturnType<typeof client.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsLagoIdQueryKey>
  >({
    queryKey: getPaymentsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlansQueryKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function getPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansQueryKey>
  >({
    queryKey: getPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPlansMutationKey() {
  return ['plans', '/plans', 'POST'] as const
}

export function getPostPlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.plans.post>[0]
      options?: Parameters<typeof client.plans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.plans.post>[0]
          options?: Parameters<typeof client.plans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansCodeQueryKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{code}', params] as const
}

export function getPlansCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeQueryKey>
  >({
    queryKey: getPlansCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlansCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPlansCodeMutationKey() {
  return ['plans', '/plans/{code}', 'PUT'] as const
}

export function getPutPlansCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['put']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlansCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['put']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPlansCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePlansCodeMutationKey() {
  return ['plans', '/plans/{code}', 'DELETE'] as const
}

export function getDeletePlansCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlansCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansCodeEntitlementsQueryKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{code}/entitlements', params] as const
}

export function getPlansCodeEntitlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeEntitlementsQueryKey>
  >({
    queryKey: getPlansCodeEntitlementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeEntitlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeEntitlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPlansCodeEntitlementsMutationKey() {
  return ['plans', '/plans/{code}/entitlements', 'POST'] as const
}

export function getPostPlansCodeEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansCodeEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).entitlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlansCodeEntitlementsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPlansCodeEntitlementsMutationKey() {
  return ['plans', '/plans/{code}/entitlements', 'PATCH'] as const
}

export function getPatchPlansCodeEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlansCodeEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).entitlements.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlansCodeEntitlementsMutationOptions<TError, TOnMutateResult>(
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

export function getPlansCodeEntitlementsFeatureCodeQueryKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
) {
  return ['plans', '/plans/{code}/entitlements/{feature_code}', params, params2] as const
}

export function getPlansCodeEntitlementsFeatureCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeEntitlementsFeatureCodeQueryKey>
  >({
    queryKey: getPlansCodeEntitlementsFeatureCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .entitlements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeEntitlementsFeatureCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeEntitlementsFeatureCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeEntitlementsFeatureCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeEntitlementsFeatureCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeEntitlementsFeatureCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeEntitlementsFeatureCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlansCodeEntitlementsFeatureCodeMutationKey() {
  return ['plans', '/plans/{code}/entitlements/{feature_code}', 'DELETE'] as const
}

export function getDeletePlansCodeEntitlementsFeatureCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeEntitlementsFeatureCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).entitlements(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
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
  const mutationDefaults = getDeletePlansCodeEntitlementsFeatureCodeMutationOptions<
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

export function getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationKey() {
  return [
    'plans',
    '/plans/{code}/entitlements/{feature_code}/privileges/{privilege_code}',
    'DELETE',
  ] as const
}

export function getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .plans(params)
        .entitlements(params2)
        .privileges(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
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
    getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationOptions<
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

export function getPostPlansCodeMetadataMutationKey() {
  return ['plans', '/plans/{code}/metadata', 'POST'] as const
}

export function getPostPlansCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlansCodeMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePlansCodeMetadataMutationKey() {
  return ['plans', '/plans/{code}/metadata', 'DELETE'] as const
}

export function getDeletePlansCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlansCodeMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPlansCodeMetadataMutationKey() {
  return ['plans', '/plans/{code}/metadata', 'PATCH'] as const
}

export function getPatchPlansCodeMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlansCodeMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlansCodeMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePlansCodeMetadataKeyMutationKey() {
  return ['plans', '/plans/{code}/metadata/{key}', 'DELETE'] as const
}

export function getDeletePlansCodeMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeMetadataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['metadata']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlansCodeMetadataKeyMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPlansCodeChargesQueryKey(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/charges', params, keyArgs] as const
}

export function getPlansCodeChargesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeChargesQueryKey>
  >({
    queryKey: getPlansCodeChargesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansCodeChargesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlansCodeCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansCodeChargesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPlansCodeChargesMutationKey() {
  return ['plans', '/plans/{code}/charges', 'POST'] as const
}

export function getPostPlansCodeChargesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['charges']['post']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['charges']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansCodeChargesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).charges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlansCodeCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['charges']['post']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['charges']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlansCodeChargesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansCodeChargesChargeCodeQueryKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
) {
  return ['plans', '/plans/{code}/charges/{charge_code}', params, params2] as const
}

export function getPlansCodeChargesChargeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeChargesChargeCodeQueryKey>
  >({
    queryKey: getPlansCodeChargesChargeCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeChargesChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeChargesChargeCodeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeChargesChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeChargesChargeCodeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPlansCodeChargesChargeCodeMutationKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}', 'PUT'] as const
}

export function getPutPlansCodeChargesChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlansCodeChargesChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).charges(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPlansCodeChargesChargeCodeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeletePlansCodeChargesChargeCodeMutationKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}', 'DELETE'] as const
}

export function getDeletePlansCodeChargesChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeChargesChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).charges(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlansCodeChargesChargeCodeMutationOptions<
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

export function getPlansCodeChargesChargeCodeFiltersQueryKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/charges/{charge_code}/filters', params, params2, keyArgs] as const
}

export function getPlansCodeChargesChargeCodeFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeChargesChargeCodeFiltersQueryKey>
  >({
    queryKey: getPlansCodeChargesChargeCodeFiltersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeChargesChargeCodeFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeChargesChargeCodeFiltersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeChargesChargeCodeFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeChargesChargeCodeFiltersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPlansCodeChargesChargeCodeFiltersMutationKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters', 'POST'] as const
}

export function getPostPlansCodeChargesChargeCodeFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansCodeChargesChargeCodeFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlansCodeChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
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
  const mutationDefaults = getPostPlansCodeChargesChargeCodeFiltersMutationOptions<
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

export function getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
) {
  return [
    'plans',
    '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getPlansCodeChargesChargeCodeFiltersFilterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey>
  >({
    queryKey: getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .filters(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeChargesChargeCodeFiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeChargesChargeCodeFiltersFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeChargesChargeCodeFiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeChargesChargeCodeFiltersFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPlansCodeChargesChargeCodeFiltersFilterIdMutationKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters/{filter_id}', 'PUT'] as const
}

export function getPutPlansCodeChargesChargeCodeFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlansCodeChargesChargeCodeFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .filters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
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
  const mutationDefaults = getPutPlansCodeChargesChargeCodeFiltersFilterIdMutationOptions<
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

export function getDeletePlansCodeChargesChargeCodeFiltersFilterIdMutationKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters/{filter_id}', 'DELETE'] as const
}

export function getDeletePlansCodeChargesChargeCodeFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeChargesChargeCodeFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .plans(params)
        .charges(params2)
        .filters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['charges']>['filters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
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
  const mutationDefaults = getDeletePlansCodeChargesChargeCodeFiltersFilterIdMutationOptions<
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

export function getPlansCodeFixedChargesQueryKey(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/fixed_charges', params, keyArgs] as const
}

export function getPlansCodeFixedChargesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeFixedChargesQueryKey>
  >({
    queryKey: getPlansCodeFixedChargesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .fixed_charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeFixedCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeFixedChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeFixedChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeFixedCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeFixedChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeFixedChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPlansCodeFixedChargesMutationKey() {
  return ['plans', '/plans/{code}/fixed_charges', 'POST'] as const
}

export function getPostPlansCodeFixedChargesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansCodeFixedChargesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).fixed_charges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlansCodeFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[0]
          options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlansCodeFixedChargesMutationOptions<TError, TOnMutateResult>(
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

export function getPlansCodeFixedChargesFixedChargeCodeQueryKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
) {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', params, params2] as const
}

export function getPlansCodeFixedChargesFixedChargeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlansCodeFixedChargesFixedChargeCodeQueryKey>
  >({
    queryKey: getPlansCodeFixedChargesFixedChargeCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .fixed_charges(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansCodeFixedChargesFixedChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeFixedChargesFixedChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlansCodeFixedChargesFixedChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlansCodeFixedChargesFixedChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansCodeFixedChargesFixedChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlansCodeFixedChargesFixedChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPlansCodeFixedChargesFixedChargeCodeMutationKey() {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', 'PUT'] as const
}

export function getPutPlansCodeFixedChargesFixedChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlansCodeFixedChargesFixedChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(params).fixed_charges(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']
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
  const mutationDefaults = getPutPlansCodeFixedChargesFixedChargeCodeMutationOptions<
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

export function getDeletePlansCodeFixedChargesFixedChargeCodeMutationKey() {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', 'DELETE'] as const
}

export function getDeletePlansCodeFixedChargesFixedChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansCodeFixedChargesFixedChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .plans(params)
        .fixed_charges(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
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
  const mutationDefaults = getDeletePlansCodeFixedChargesFixedChargeCodeMutationOptions<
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

export function getQuotesQueryKey(options?: Parameters<typeof client.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes', keyArgs] as const
}

export function getQuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(options?: Parameters<typeof client.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesQueryKey>
  >({
    queryKey: getQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuotesLagoIdQueryKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{lago_id}', params] as const
}

export function getQuotesLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesLagoIdQueryKey>
  >({
    queryKey: getQuotesLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotesLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuotesLagoIdVersionsQueryKey(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{lago_id}/versions', params, keyArgs] as const
}

export function getQuotesLagoIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotesLagoIdVersionsQueryKey>
  >({
    queryKey: getQuotesLagoIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotes(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotesLagoIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesLagoIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuotesLagoIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuotesLagoIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotesLagoIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuotesLagoIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQuoteVersionsLagoIdQueryKey(
  params: Parameters<typeof client.quote_versions>[0],
) {
  return ['quote_versions', '/quote_versions/{lago_id}', params] as const
}

export function getQuoteVersionsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuoteVersionsLagoIdQueryKey>
  >({
    queryKey: getQuoteVersionsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quote_versions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuoteVersionsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuoteVersionsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuoteVersionsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuoteVersionsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuoteVersionsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuoteVersionsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostQuoteVersionsLagoIdApproveMutationKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/approve', 'POST'] as const
}

export function getPostQuoteVersionsLagoIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quote_versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteVersionsLagoIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote_versions(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteVersionsLagoIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuoteVersionsLagoIdApproveMutationOptions<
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

export function getPostQuoteVersionsLagoIdVoidMutationKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/void', 'POST'] as const
}

export function getPostQuoteVersionsLagoIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quote_versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteVersionsLagoIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote_versions(params).void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteVersionsLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuoteVersionsLagoIdVoidMutationOptions<TError, TOnMutateResult>(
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

export function getPostQuoteVersionsLagoIdCloneMutationKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/clone', 'POST'] as const
}

export function getPostQuoteVersionsLagoIdCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quote_versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteVersionsLagoIdCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote_versions(params).clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteVersionsLagoIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[0]
          options?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuoteVersionsLagoIdCloneMutationOptions<TError, TOnMutateResult>(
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

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function getPostSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscriptions.post>[0]
          options?: Parameters<typeof client.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsExternalIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}', params, keyArgs] as const
}

export function getSubscriptionsExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}', 'PUT'] as const
}

export function getPutSubscriptionsExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsExternalIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSubscriptionsExternalIdMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}', 'DELETE'] as const
}

export function getDeleteSubscriptionsExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubscriptionsExternalIdMutationOptions<TError, TOnMutateResult>(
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

export function getSubscriptionsExternalIdLifetimeUsageQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{external_id}/lifetime_usage', params] as const
}

export function getSubscriptionsExternalIdLifetimeUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdLifetimeUsageQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdLifetimeUsageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .lifetime_usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdLifetimeUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdLifetimeUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdLifetimeUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdLifetimeUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdLifetimeUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdLifetimeUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdLifetimeUsageMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/lifetime_usage', 'PUT'] as const
}

export function getPutSubscriptionsExternalIdLifetimeUsageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdLifetimeUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).lifetime_usage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalIdLifetimeUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsExternalIdLifetimeUsageMutationOptions<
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

export function getSubscriptionsExternalIdAlertsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/alerts', params, keyArgs] as const
}

export function getSubscriptionsExternalIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdAlertsQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdAlertsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSubscriptionsExternalIdAlertsMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts', 'POST'] as const
}

export function getPostSubscriptionsExternalIdAlertsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsExternalIdAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionsExternalIdAlertsMutationOptions<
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

export function getDeleteSubscriptionsExternalIdAlertsMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts', 'DELETE'] as const
}

export function getDeleteSubscriptionsExternalIdAlertsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsExternalIdAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).alerts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubscriptionsExternalIdAlertsMutationOptions<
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

export function getSubscriptionsExternalIdAlertsCodeQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/alerts/{code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdAlertsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdAlertsCodeQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdAlertsCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .alerts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdAlertsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdAlertsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdAlertsCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdAlertsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdAlertsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdAlertsCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdAlertsCodeMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts/{code}', 'PUT'] as const
}

export function getPutSubscriptionsExternalIdAlertsCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdAlertsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).alerts(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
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
  const mutationDefaults = getPutSubscriptionsExternalIdAlertsCodeMutationOptions<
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

export function getDeleteSubscriptionsExternalIdAlertsCodeMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts/{code}', 'DELETE'] as const
}

export function getDeleteSubscriptionsExternalIdAlertsCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsExternalIdAlertsCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .alerts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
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
  const mutationDefaults = getDeleteSubscriptionsExternalIdAlertsCodeMutationOptions<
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

export function getSubscriptionsExternalIdEntitlementsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/entitlements', params, keyArgs] as const
}

export function getSubscriptionsExternalIdEntitlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdEntitlementsQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdEntitlementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdEntitlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdEntitlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsExternalIdEntitlementsMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/entitlements', 'PATCH'] as const
}

export function getPatchSubscriptionsExternalIdEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsExternalIdEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).entitlements.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsExternalIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubscriptionsExternalIdEntitlementsMutationOptions<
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

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/entitlements/{feature_code}',
    'DELETE',
  ] as const
}

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .entitlements(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalIdEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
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
  const mutationDefaults = getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeMutationOptions<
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

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/entitlements/{feature_code}/privileges/{privilege_code}',
    'DELETE',
  ] as const
}

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .entitlements(params2)
        .privileges(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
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
    getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeMutationOptions<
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

export function getSubscriptionsExternalIdFixedChargesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/fixed_charges', params, keyArgs] as const
}

export function getSubscriptionsExternalIdFixedChargesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdFixedChargesQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdFixedChargesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .fixed_charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdFixedCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdFixedChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdFixedChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdFixedCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdFixedChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdFixedChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsExternalIdChargesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/charges', params, keyArgs] as const
}

export function getSubscriptionsExternalIdChargesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdChargesQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdChargesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdCharges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdChargesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsExternalIdChargesChargeCodeQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdChargesChargeCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdChargesChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdChargesChargeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdChargesChargeCodeMutationKey() {
  return ['subscriptions', '/subscriptions/{external_id}/charges/{charge_code}', 'PUT'] as const
}

export function getPutSubscriptionsExternalIdChargesChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdChargesChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).charges(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalIdChargesChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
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
  const mutationDefaults = getPutSubscriptionsExternalIdChargesChargeCodeMutationOptions<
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

export function getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeFiltersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdChargesChargeCodeFilters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeFiltersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdChargesChargeCodeFilters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeFiltersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSubscriptionsExternalIdChargesChargeCodeFiltersMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters',
    'POST',
  ] as const
}

export function getPostSubscriptionsExternalIdChargesChargeCodeFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsExternalIdChargesChargeCodeFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsExternalIdChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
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
  const mutationDefaults = getPostSubscriptionsExternalIdChargesChargeCodeFiltersMutationOptions<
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

export function getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .filters(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    'PUT',
  ] as const
}

export function getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .filters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
            >['put']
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
    getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationOptions<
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

export function getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    'DELETE',
  ] as const
}

export function getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .charges(params2)
        .filters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
    getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdMutationOptions<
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

export function getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey>
  >({
    queryKey: getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .fixed_charges(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    'PUT',
  ] as const
}

export function getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(params)
        .fixed_charges(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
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
  const mutationDefaults = getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeMutationOptions<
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

export function getTaxesQueryKey(options?: Parameters<typeof client.taxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['taxes', '/taxes', keyArgs] as const
}

export function getTaxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(options?: Parameters<typeof client.taxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxesQueryKey>
  >({
    queryKey: getTaxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaxes<
  TData = Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxes<
  TData = Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaxesMutationKey() {
  return ['taxes', '/taxes', 'POST'] as const
}

export function getPostTaxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.taxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.taxes.post>[0]
      options?: Parameters<typeof client.taxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.taxes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.taxes.post>[0]
          options?: Parameters<typeof client.taxes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaxesCodeQueryKey(params: Parameters<typeof client.taxes>[0]) {
  return ['taxes', '/taxes/{code}', params] as const
}

export function getTaxesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: Parameters<ReturnType<typeof client.taxes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxesCodeQueryKey>
  >({
    queryKey: getTaxesCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .taxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaxesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTaxesCodeMutationKey() {
  return ['taxes', '/taxes/{code}', 'PUT'] as const
}

export function getPutTaxesCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.taxes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.taxes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.taxes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTaxesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.taxes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.taxes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTaxesCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTaxesCodeMutationKey() {
  return ['taxes', '/taxes/{code}', 'DELETE'] as const
}

export function getDeleteTaxesCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.taxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.taxes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.taxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaxesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.taxes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.taxes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTaxesCodeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageAttributionTypesQueryKey(
  options?: Parameters<typeof client.usage_attribution_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage_attribution_types', '/usage_attribution_types', keyArgs] as const
}

export function getUsageAttributionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.get>>['error'], null>,
>(options?: Parameters<typeof client.usage_attribution_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageAttributionTypesQueryKey>
  >({
    queryKey: getUsageAttributionTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usage_attribution_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsageAttributionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageAttributionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage_attribution_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsageAttributionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsageAttributionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageAttributionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage_attribution_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsageAttributionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsageAttributionTypesMutationKey() {
  return ['usage_attribution_types', '/usage_attribution_types', 'POST'] as const
}

export function getPostUsageAttributionTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.usage_attribution_types.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.usage_attribution_types.post>[0]
      options?: Parameters<typeof client.usage_attribution_types.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsageAttributionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usage_attribution_types.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsageAttributionTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.usage_attribution_types.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.usage_attribution_types.post>[0]
          options?: Parameters<typeof client.usage_attribution_types.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsageAttributionTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageAttributionTypesCodeQueryKey(
  params: Parameters<typeof client.usage_attribution_types>[0],
) {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', params] as const
}

export function getUsageAttributionTypesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageAttributionTypesCodeQueryKey>
  >({
    queryKey: getUsageAttributionTypesCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .usage_attribution_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsageAttributionTypesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageAttributionTypesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsageAttributionTypesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsageAttributionTypesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageAttributionTypesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsageAttributionTypesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsageAttributionTypesCodeMutationKey() {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', 'PUT'] as const
}

export function getPutUsageAttributionTypesCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usage_attribution_types>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[0]
      options?: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsageAttributionTypesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usage_attribution_types(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[0]
          options?: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsageAttributionTypesCodeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsageAttributionTypesCodeMutationKey() {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', 'DELETE'] as const
}

export function getDeleteUsageAttributionTypesCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usage_attribution_types>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsageAttributionTypesCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usage_attribution_types(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsageAttributionTypesCodeMutationOptions<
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

export function getWalletsQueryKey(options?: Parameters<typeof client.wallets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wallets', '/wallets', keyArgs] as const
}

export function getWalletsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(options?: Parameters<typeof client.wallets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWalletsQueryKey>
  >({
    queryKey: getWalletsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wallets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWallets<
  TData = Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wallets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWallets<
  TData = Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wallets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWalletsMutationKey() {
  return ['wallets', '/wallets', 'POST'] as const
}

export function getPostWalletsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wallets.post>[0]
      options?: Parameters<typeof client.wallets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWallets<
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.wallets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.wallets.post>[0]
          options?: Parameters<typeof client.wallets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletsLagoIdQueryKey(params: Parameters<typeof client.wallets>[0]) {
  return ['wallets', '/wallets/{lago_id}', params] as const
}

export function getWalletsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: Parameters<ReturnType<typeof client.wallets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWalletsLagoIdQueryKey>
  >({
    queryKey: getWalletsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wallets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWalletsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletsLagoIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWalletsLagoIdMutationKey() {
  return ['wallets', '/wallets/{lago_id}', 'PUT'] as const
}

export function getPutWalletsLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wallets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.wallets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletsLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.wallets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.wallets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletsLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWalletsLagoIdMutationKey() {
  return ['wallets', '/wallets/{lago_id}', 'DELETE'] as const
}

export function getDeleteWalletsLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wallets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWalletsLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wallets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.wallets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWalletsLagoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWalletsLagoIdMetadataMutationKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'POST'] as const
}

export function getPostWalletsLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletsLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[0]
          options?: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletsLagoIdMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWalletsLagoIdMetadataMutationKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'DELETE'] as const
}

export function getDeleteWalletsLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWalletsLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWalletsLagoIdMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWalletsLagoIdMetadataMutationKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'PATCH'] as const
}

export function getPatchWalletsLagoIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletsLagoIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletsLagoIdMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWalletsLagoIdMetadataKeyMutationKey() {
  return ['wallets', '/wallets/{lago_id}/metadata/{key}', 'DELETE'] as const
}

export function getDeleteWalletsLagoIdMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  params2: Parameters<ReturnType<typeof client.wallets>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWalletsLagoIdMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallets(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWalletsLagoIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallets>[0],
  params2: Parameters<ReturnType<typeof client.wallets>['metadata']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']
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
  const mutationDefaults = getDeleteWalletsLagoIdMetadataKeyMutationOptions<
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

export function getPostWalletTransactionsMutationKey() {
  return ['wallet_transactions', '/wallet_transactions', 'POST'] as const
}

export function getPostWalletTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet_transactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wallet_transactions.post>[0]
      options?: Parameters<typeof client.wallet_transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet_transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.wallet_transactions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wallet_transactions.post>[0]
          options?: Parameters<typeof client.wallet_transactions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletTransactionsLagoIdQueryKey(
  params: Parameters<typeof client.wallet_transactions>[0],
) {
  return ['wallet_transactions', '/wallet_transactions/{lago_id}', params] as const
}

export function getWalletTransactionsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletTransactionsLagoIdQueryKey>
  >({
    queryKey: getWalletTransactionsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wallet_transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletTransactionsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletTransactionsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletTransactionsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletTransactionsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletTransactionsLagoIdPaymentUrlMutationKey() {
  return ['wallet_transactions', '/wallet_transactions/{lago_id}/payment_url', 'POST'] as const
}

export function getPostWalletTransactionsLagoIdPaymentUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet_transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletTransactionsLagoIdPaymentUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .wallet_transactions(params)
        .payment_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletTransactionsLagoIdPaymentUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.wallet_transactions>['payment_url']['post']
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
  const mutationDefaults = getPostWalletTransactionsLagoIdPaymentUrlMutationOptions<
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

export function getWalletTransactionsLagoIdConsumptionsQueryKey(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/consumptions',
    params,
    keyArgs,
  ] as const
}

export function getWalletTransactionsLagoIdConsumptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletTransactionsLagoIdConsumptionsQueryKey>
  >({
    queryKey: getWalletTransactionsLagoIdConsumptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wallet_transactions(params)
        .consumptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletTransactionsLagoIdConsumptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdConsumptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletTransactionsLagoIdConsumptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletTransactionsLagoIdConsumptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdConsumptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletTransactionsLagoIdConsumptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWalletTransactionsLagoIdFundingsQueryKey(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/fundings',
    params,
    keyArgs,
  ] as const
}

export function getWalletTransactionsLagoIdFundingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletTransactionsLagoIdFundingsQueryKey>
  >({
    queryKey: getWalletTransactionsLagoIdFundingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wallet_transactions(params)
        .fundings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletTransactionsLagoIdFundings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletTransactionsLagoIdFundingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletTransactionsLagoIdFundings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletTransactionsLagoIdFundingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletTransactionsLagoIdFundingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWalletsLagoIdWalletTransactionsQueryKey(
  params: Parameters<typeof client.wallets>[0],
  options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wallets', '/wallets/{lago_id}/wallet_transactions', params, keyArgs] as const
}

export function getWalletsLagoIdWalletTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletsLagoIdWalletTransactionsQueryKey>
  >({
    queryKey: getWalletsLagoIdWalletTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wallets(params)
        .wallet_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletsLagoIdWalletTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsLagoIdWalletTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletsLagoIdWalletTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletsLagoIdWalletTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletsLagoIdWalletTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletsLagoIdWalletTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksPublicKeyQueryKey() {
  return ['webhooks', '/webhooks/public_key'] as const
}

export function getWebhooksPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.public_key.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.public_key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.public_key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksPublicKeyQueryKey>
  >({
    queryKey: getWebhooksPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.public_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.public_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.public_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWebhooksJsonPublicKeyQueryKey() {
  return ['webhooks', '/webhooks/json_public_key'] as const
}

export function getWebhooksJsonPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.json_public_key.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksJsonPublicKeyQueryKey>
  >({
    queryKey: getWebhooksJsonPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.json_public_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksJsonPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksJsonPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.json_public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksJsonPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksJsonPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksJsonPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.json_public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksJsonPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWebhookEndpointsQueryKey(
  options?: Parameters<typeof client.webhook_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_endpoints', '/webhook_endpoints', keyArgs] as const
}

export function getWebhookEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.webhook_endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookEndpointsQueryKey>
  >({
    queryKey: getWebhookEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook_endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhookEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhookEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhookEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhookEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhookEndpointsMutationKey() {
  return ['webhook_endpoints', '/webhook_endpoints', 'POST'] as const
}

export function getPostWebhookEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook_endpoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhook_endpoints.post>[0]
      options?: Parameters<typeof client.webhook_endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhookEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhook_endpoints.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhook_endpoints.post>[0]
          options?: Parameters<typeof client.webhook_endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhookEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhookEndpointsLagoIdQueryKey(
  params: Parameters<typeof client.webhook_endpoints>[0],
) {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', params] as const
}

export function getWebhookEndpointsLagoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookEndpointsLagoIdQueryKey>
  >({
    queryKey: getWebhookEndpointsLagoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhook_endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhookEndpointsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookEndpointsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhookEndpointsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhookEndpointsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookEndpointsLagoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhookEndpointsLagoIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWebhookEndpointsLagoIdMutationKey() {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', 'PUT'] as const
}

export function getPutWebhookEndpointsLagoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook_endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhookEndpointsLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_endpoints(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhookEndpointsLagoIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWebhookEndpointsLagoIdMutationKey() {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', 'DELETE'] as const
}

export function getDeleteWebhookEndpointsLagoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook_endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookEndpointsLagoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhookEndpointsLagoIdMutationOptions<TError, TOnMutateResult>(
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
