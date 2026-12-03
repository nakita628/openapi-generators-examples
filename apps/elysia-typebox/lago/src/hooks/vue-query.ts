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

export function getBillingEntitiesQueryOptions(
  options?: Parameters<typeof client.billing_entities.get>[0],
) {
  return {
    queryKey: getBillingEntitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billing_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillingEntities<
  TData = Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
          ReturnType<typeof getBillingEntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillingEntitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billing_entities.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.billing_entities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.billing_entities.post>[0]
            options?: Parameters<typeof client.billing_entities.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.billing_entities>[0]>,
) {
  return ['billing_entities', '/billing_entities/{code}', toValue(params)] as const
}

export function getBillingEntitiesCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_entities>[0]>,
  options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillingEntitiesCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billing_entities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.billing_entities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillingEntitiesCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBillingEntitiesCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billing_entities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.billing_entities>[0]>) {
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
      const { data, error } = await client.billing_entities(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.billing_entities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getActivityLogsQueryOptions(
  options?: Parameters<typeof client.activity_logs.get>[0],
) {
  return {
    queryKey: getActivityLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getActivityLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActivityLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.activity_logs.get({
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

export function getActivityLogsActivityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.activity_logs>[0]>,
) {
  return ['activity_logs', '/activity_logs/{activity_id}', toValue(params)] as const
}

export function getActivityLogsActivityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.activity_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getActivityLogsActivityIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .activity_logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.activity_logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActivityLogsActivityIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getActivityLogsActivityIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .activity_logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddOnsQueryKey(options?: Parameters<typeof client.add_ons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['add_ons', '/add_ons', keyArgs] as const
}

export function getAddOnsQueryOptions(options?: Parameters<typeof client.add_ons.get>[0]) {
  return {
    queryKey: getAddOnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.add_ons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddOns<
  TData = Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
          ReturnType<typeof getAddOnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.add_ons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddOnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.add_ons.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.add_ons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.add_ons.post>[0]
            options?: Parameters<typeof client.add_ons.post>[1]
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

export function getAddOnsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>,
) {
  return ['add_ons', '/add_ons/{code}', toValue(params)] as const
}

export function getAddOnsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>,
  options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddOnsCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .add_ons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAddOnsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddOnsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAddOnsCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .add_ons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAddOnsCodeMutationKey() {
  return ['add_ons', '/add_ons/{code}', 'PUT'] as const
}

export function getPutAddOnsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>) {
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
      const { data, error } = await client.add_ons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>) {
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
      const { data, error } = await client.add_ons(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.add_ons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLogsQueryOptions(options?: Parameters<typeof client.api_logs.get>[0]) {
  return {
    queryKey: getApiLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api_logs.get({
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

export function getApiLogsRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api_logs>[0]>,
) {
  return ['api_logs', '/api_logs/{request_id}', toValue(params)] as const
}

export function getApiLogsRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLogsRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api_logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLogsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api_logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLogsRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLogsRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api_logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsGrossRevenueQueryKey(
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/gross_revenue', keyArgs] as const
}

export function getAnalyticsGrossRevenueQueryOptions(
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0],
) {
  return {
    queryKey: getAnalyticsGrossRevenueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.gross_revenue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsGrossRevenueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.gross_revenue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsGrossRevenueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.gross_revenue.get({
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

export function getAnalyticsInvoiceCollectionQueryKey(
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoice_collection', keyArgs] as const
}

export function getAnalyticsInvoiceCollectionQueryOptions(
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0],
) {
  return {
    queryKey: getAnalyticsInvoiceCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.invoice_collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsInvoiceCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoice_collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsInvoiceCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.invoice_collection.get({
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

export function getAnalyticsInvoicedUsageQueryKey(
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoiced_usage', keyArgs] as const
}

export function getAnalyticsInvoicedUsageQueryOptions(
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0],
) {
  return {
    queryKey: getAnalyticsInvoicedUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.invoiced_usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsInvoicedUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsInvoicedUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.invoiced_usage.get({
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

export function getAnalyticsMrrQueryKey(options?: Parameters<typeof client.analytics.mrr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/mrr', keyArgs] as const
}

export function getAnalyticsMrrQueryOptions(
  options?: Parameters<typeof client.analytics.mrr.get>[0],
) {
  return {
    queryKey: getAnalyticsMrrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.mrr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsMrr<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsMrrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.mrr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsMrrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.mrr.get({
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

export function getAnalyticsOverdueBalanceQueryKey(
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/overdue_balance', keyArgs] as const
}

export function getAnalyticsOverdueBalanceQueryOptions(
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0],
) {
  return {
    queryKey: getAnalyticsOverdueBalanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.overdue_balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsOverdueBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.overdue_balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsOverdueBalanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.overdue_balance.get({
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

export function getAnalyticsUsageQueryKey(
  options?: Parameters<typeof client.analytics.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/usage', keyArgs] as const
}

export function getAnalyticsUsageQueryOptions(
  options?: Parameters<typeof client.analytics.usage.get>[0],
) {
  return {
    queryKey: getAnalyticsUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.usage.get({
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

export function getAppliedCouponsQueryKey(
  options?: Parameters<typeof client.applied_coupons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applied_coupons', '/applied_coupons', keyArgs] as const
}

export function getAppliedCouponsQueryOptions(
  options?: Parameters<typeof client.applied_coupons.get>[0],
) {
  return {
    queryKey: getAppliedCouponsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.applied_coupons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppliedCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
          ReturnType<typeof getAppliedCouponsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applied_coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppliedCouponsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.applied_coupons.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.applied_coupons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.applied_coupons.post>[0]
            options?: Parameters<typeof client.applied_coupons.post>[1]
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

export function getBillableMetricsQueryOptions(
  options?: Parameters<typeof client.billable_metrics.get>[0],
) {
  return {
    queryKey: getBillableMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billable_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillableMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getBillableMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billable_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillableMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billable_metrics.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.billable_metrics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.billable_metrics.post>[0]
            options?: Parameters<typeof client.billable_metrics.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>,
) {
  return ['billable_metrics', '/billable_metrics/{code}', toValue(params)] as const
}

export function getBillableMetricsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>,
  options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillableMetricsCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billable_metrics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillableMetricsCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBillableMetricsCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billable_metrics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>) {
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
      const { data, error } = await client.billable_metrics(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>) {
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
      const { data, error } = await client.billable_metrics(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.billable_metrics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getFeaturesQueryOptions(options?: Parameters<typeof client.features.get>[0]) {
  return {
    queryKey: getFeaturesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
          ReturnType<typeof getFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeaturesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.features.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.features.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.features.post>[0]
            options?: Parameters<typeof client.features.post>[1]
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

export function getFeaturesCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
) {
  return ['features', '/features/{code}', toValue(params)] as const
}

export function getFeaturesCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: Parameters<ReturnType<typeof client.features>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeaturesCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .features(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeaturesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeaturesCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeaturesCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .features(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFeaturesCodeMutationKey() {
  return ['features', '/features/{code}', 'PUT'] as const
}

export function getPutFeaturesCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>) {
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
      const { data, error } = await client.features(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeaturesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>) {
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
      const { data, error } = await client.features(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.features>['privileges']>[0]>,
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
        .features(toValue(params))
        .privileges(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.features>['privileges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCouponsQueryOptions(options?: Parameters<typeof client.coupons.get>[0]) {
  return {
    queryKey: getCouponsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.coupons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
          ReturnType<typeof getCouponsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCouponsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.coupons.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.coupons.post>[0]
            options?: Parameters<typeof client.coupons.post>[1]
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

export function getCouponsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
) {
  return ['coupons', '/coupons/{code}', toValue(params)] as const
}

export function getCouponsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: Parameters<ReturnType<typeof client.coupons>['get']>[0],
) {
  return {
    queryKey: computed(() => getCouponsCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .coupons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCouponsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCouponsCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .coupons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCouponsCodeMutationKey() {
  return ['coupons', '/coupons/{code}', 'PUT'] as const
}

export function getPutCouponsCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>) {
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
      const { data, error } = await client.coupons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>) {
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
      const { data, error } = await client.coupons(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCreditNotesQueryOptions(
  options?: Parameters<typeof client.credit_notes.get>[0],
) {
  return {
    queryKey: getCreditNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credit_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCreditNotes<
  TData = Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
          ReturnType<typeof getCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credit_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreditNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credit_notes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.credit_notes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.credit_notes.post>[0]
            options?: Parameters<typeof client.credit_notes.post>[1]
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

export function getCreditNotesLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
) {
  return ['credit_notes', '/credit_notes/{lago_id}', toValue(params)] as const
}

export function getCreditNotesLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreditNotesLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .credit_notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreditNotesLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreditNotesLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .credit_notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client.credit_notes(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client
        .credit_notes(toValue(params))
        .download.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client
        .credit_notes(toValue(params))
        .download_xml.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client.credit_notes(toValue(params)).void.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client
        .credit_notes(toValue(params))
        .metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client
        .credit_notes(toValue(params))
        .metadata.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>) {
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
      const { data, error } = await client
        .credit_notes(toValue(params))
        .metadata.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.credit_notes>['metadata']>[0]>,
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
        .credit_notes(toValue(params))
        .metadata(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.credit_notes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.credit_notes>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCustomersQueryOptions(options?: Parameters<typeof client.customers.get>[0]) {
  return {
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{external_customer_id}', toValue(params)] as const
}

export function getCustomersExternalCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersExternalCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersExternalCustomerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/applied_coupons',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdAppliedCouponsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdAppliedCouponsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .applied_coupons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdAppliedCouponsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdAppliedCouponsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .applied_coupons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['applied_coupons']>[0]>,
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
        .customers(toValue(params))
        .applied_coupons(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['applied_coupons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/credit_notes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdCreditNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdCreditNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .credit_notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdCreditNotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdCreditNotesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .credit_notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/invoices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdInvoicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdPaymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPaymentRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_requests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPaymentRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomersExternalCustomerIdPaymentRequestsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .payment_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdPaymentRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdPaymentRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .payment_requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPortalUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{external_customer_id}/portal_url', toValue(params)] as const
}

export function getCustomersExternalCustomerIdPortalUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdPortalUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .portal_url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdPortalUrlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersExternalCustomerIdPortalUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .portal_url.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/subscriptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdWalletsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/wallets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdWalletsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdWalletsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .wallets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdWalletsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdWalletsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .wallets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client.customers(toValue(params)).wallets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
) {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{code}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCustomersExternalCustomerIdWalletsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdWalletsCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .wallets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdWalletsCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomersExternalCustomerIdWalletsCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .wallets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
      const { data, error } = await client
        .customers(toValue(params))
        .wallets(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
      const { data, error } = await client
        .customers(toValue(params))
        .wallets(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>[0]
  >,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
        .metadata(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .wallets(toValue(params2))
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdWalletsWalletCodeAlertsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .wallets(toValue(params2))
          .alerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
) {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .wallets(toValue(params2))
        .alerts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .wallets(toValue(params2))
          .alerts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
        .alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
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
        .customers(toValue(params))
        .wallets(toValue(params2))
        .alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['wallets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/current_usage',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdCurrentUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdCurrentUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .current_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdCurrentUsageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdCurrentUsageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .current_usage.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdProjectedUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/projected_usage',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdProjectedUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdProjectedUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .projected_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdProjectedUsageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdProjectedUsageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .projected_usage.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdPastUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/past_usage',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPastUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdPastUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .past_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdPastUsageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdPastUsageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .past_usage.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersExternalCustomerIdAttributedUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/attributed_usage',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdAttributedUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomersExternalCustomerIdAttributedUsageQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .attributed_usage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdAttributedUsageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdAttributedUsageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .attributed_usage.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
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
      const { data, error } = await client
        .customers(toValue(params))
        .checkout_url.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomersExternalCustomerIdPaymentMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersExternalCustomerIdPaymentMethodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .payment_methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersExternalCustomerIdPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomersExternalCustomerIdPaymentMethodsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .payment_methods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['payment_methods']>[0]>,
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
        .customers(toValue(params))
        .payment_methods(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['payment_methods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['payment_methods']>[0]>,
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
        .customers(toValue(params))
        .payment_methods(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['payment_methods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
              >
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
        { mutationFn?: unknown }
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

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.batch.post>[0]
            options?: Parameters<typeof client.events.batch.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEventsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{transaction_id}', toValue(params)] as const
}

export function getEventsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsTransactionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEventsTransactionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeesQueryKey(options?: Parameters<typeof client.fees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fees', '/fees', keyArgs] as const
}

export function getFeesQueryOptions(options?: Parameters<typeof client.fees.get>[0]) {
  return {
    queryKey: getFeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFees<
  TData = Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
          ReturnType<typeof getFeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fees.get({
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

export function getFeesLagoIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>) {
  return ['fees', '/fees/{lago_id}', toValue(params)] as const
}

export function getFeesLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>,
  options?: Parameters<ReturnType<typeof client.fees>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeesLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeesLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeesLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFeesLagoIdMutationKey() {
  return ['fees', '/fees/{lago_id}', 'PUT'] as const
}

export function getPutFeesLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>) {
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
      const { data, error } = await client.fees(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>) {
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
      const { data, error } = await client.fees(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInvoicesQueryOptions(options?: Parameters<typeof client.invoices.get>[0]) {
  return {
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.invoices.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invoices.post>[0]
            options?: Parameters<typeof client.invoices.post>[1]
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

export function getInvoicesLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
) {
  return ['invoices', '/invoices/{lago_id}', toValue(params)] as const
}

export function getInvoicesLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutInvoicesLagoIdMutationKey() {
  return ['invoices', '/invoices/{lago_id}', 'PUT'] as const
}

export function getPutInvoicesLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvoicesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).download.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client
        .invoices(toValue(params))
        .download_xml.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).finalize.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client
        .invoices(toValue(params))
        .lose_dispute.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).refresh.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).retry.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).payment_url.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.invoices.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.invoices.preview.post>[0]
            options?: Parameters<typeof client.invoices.preview.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client
        .invoices(toValue(params))
        .retry_payment.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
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
      const { data, error } = await client.invoices(toValue(params)).void.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrderFormsQueryOptions(options?: Parameters<typeof client.order_forms.get>[0]) {
  return {
    queryKey: getOrderFormsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.order_forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrderForms<
  TData = Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
          ReturnType<typeof getOrderFormsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrderFormsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.order_forms.get({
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

export function getOrderFormsLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>,
) {
  return ['order_forms', '/order_forms/{lago_id}', toValue(params)] as const
}

export function getOrderFormsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>,
  options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrderFormsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .order_forms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrderFormsLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrderFormsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .order_forms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>) {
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
      const { data, error } = await client
        .order_forms(toValue(params))
        .mark_as_signed.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>) {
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
      const { data, error } = await client.order_forms(toValue(params)).void.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.order_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrdersQueryOptions(options?: Parameters<typeof client.orders.get>[0]) {
  return {
    queryKey: getOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
          ReturnType<typeof getOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.orders.get({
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

export function getOrdersLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
) {
  return ['orders', '/orders/{lago_id}', toValue(params)] as const
}

export function getOrdersLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrdersLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrdersLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrdersLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrdersLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>) {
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
      const { data, error } = await client.orders(toValue(params)).execute.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrganizationsQueryOptions(
  options?: Parameters<typeof client.organizations.get>[0],
) {
  return {
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organizations.put>[0]
            options?: Parameters<typeof client.organizations.put>[1]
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

export function getPaymentReceiptsQueryOptions(
  options?: Parameters<typeof client.payment_receipts.get>[0],
) {
  return {
    queryKey: getPaymentReceiptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentReceiptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_receipts.get({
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

export function getPaymentReceiptsLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_receipts>[0]>,
) {
  return ['payment_receipts', '/payment_receipts/{lago_id}', toValue(params)] as const
}

export function getPaymentReceiptsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentReceiptsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentReceiptsLagoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentReceiptsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getPaymentRequestsQueryOptions(
  options?: Parameters<typeof client.payment_requests.get>[0],
) {
  return {
    queryKey: getPaymentRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentRequests<
  TData = Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_requests.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_requests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payment_requests.post>[0]
            options?: Parameters<typeof client.payment_requests.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_requests>[0]>,
) {
  return ['payment_requests', '/payment_requests/{lago_id}', toValue(params)] as const
}

export function getPaymentRequestsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_requests>[0]>,
  options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentRequestsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment_requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentRequestsLagoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPaymentRequestsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentsQueryKey(options?: Parameters<typeof client.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payments', '/payments', keyArgs] as const
}

export function getPaymentsQueryOptions(options?: Parameters<typeof client.payments.get>[0]) {
  return {
    queryKey: getPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayments<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payments.post>[0]
            options?: Parameters<typeof client.payments.post>[1]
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

export function getPaymentsLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
) {
  return ['payments', '/payments/{lago_id}', toValue(params)] as const
}

export function getPaymentsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlansQueryKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function getPlansQueryOptions(options?: Parameters<typeof client.plans.get>[0]) {
  return {
    queryKey: getPlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
          ReturnType<typeof getPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plans.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.plans.post>[0]
            options?: Parameters<typeof client.plans.post>[1]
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

export function getPlansCodeQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
  return ['plans', '/plans/{code}', toValue(params)] as const
}

export function getPlansCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlansCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlansCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPlansCodeMutationKey() {
  return ['plans', '/plans/{code}', 'PUT'] as const
}

export function getPutPlansCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPlansCodeEntitlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
) {
  return ['plans', '/plans/{code}/entitlements', toValue(params)] as const
}

export function getPlansCodeEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeEntitlementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeEntitlementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlansCodeEntitlementsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).entitlements.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).entitlements.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
) {
  return [
    'plans',
    '/plans/{code}/entitlements/{feature_code}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPlansCodeEntitlementsFeatureCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeEntitlementsFeatureCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .entitlements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeEntitlementsFeatureCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlansCodeEntitlementsFeatureCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .entitlements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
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
      const { data, error } = await client
        .plans(toValue(params))
        .entitlements(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']>[0]
  >,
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
        .plans(toValue(params))
        .entitlements(toValue(params2))
        .privileges(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['entitlements']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).metadata.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).metadata.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['metadata']>[0]>,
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
      const { data, error } = await client
        .plans(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/charges', toValue(params), keyArgs] as const
}

export function getPlansCodeChargesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeChargesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeChargesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlansCodeChargesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .charges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).charges.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
) {
  return [
    'plans',
    '/plans/{code}/charges/{charge_code}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPlansCodeChargesChargeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeChargesChargeCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .charges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeChargesChargeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlansCodeChargesChargeCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .charges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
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
      const { data, error } = await client
        .plans(toValue(params))
        .charges(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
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
      const { data, error } = await client
        .plans(toValue(params))
        .charges(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['charges']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'plans',
    '/plans/{code}/charges/{charge_code}/filters',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPlansCodeChargesChargeCodeFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPlansCodeChargesChargeCodeFiltersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .charges(toValue(params2))
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeChargesChargeCodeFiltersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPlansCodeChargesChargeCodeFiltersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .charges(toValue(params2))
          .filters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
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
        .plans(toValue(params))
        .charges(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
) {
  return [
    'plans',
    '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPlansCodeChargesChargeCodeFiltersFilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPlansCodeChargesChargeCodeFiltersFilterIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .charges(toValue(params2))
          .filters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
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
        .plans(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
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
        .plans(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['charges']>['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['charges']>['filters']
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/fixed_charges', toValue(params), keyArgs] as const
}

export function getPlansCodeFixedChargesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeFixedChargesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .fixed_charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeFixedChargesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlansCodeFixedChargesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .fixed_charges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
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
      const { data, error } = await client.plans(toValue(params)).fixed_charges.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
) {
  return [
    'plans',
    '/plans/{code}/fixed_charges/{fixed_charge_code}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPlansCodeFixedChargesFixedChargeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansCodeFixedChargesFixedChargeCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .fixed_charges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansCodeFixedChargesFixedChargeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlansCodeFixedChargesFixedChargeCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .fixed_charges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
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
      const { data, error } = await client
        .plans(toValue(params))
        .fixed_charges(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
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
        .plans(toValue(params))
        .fixed_charges(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getQuotesQueryOptions(options?: Parameters<typeof client.quotes.get>[0]) {
  return {
    queryKey: getQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quotes.get({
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

export function getQuotesLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
) {
  return ['quotes', '/quotes/{lago_id}', toValue(params)] as const
}

export function getQuotesLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQuotesLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuotesLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuotesLagoIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{lago_id}/versions', toValue(params), keyArgs] as const
}

export function getQuotesLagoIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuotesLagoIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quotes(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuotesLagoIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuotesLagoIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quotes(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuoteVersionsLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
) {
  return ['quote_versions', '/quote_versions/{lago_id}', toValue(params)] as const
}

export function getQuoteVersionsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
  options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuoteVersionsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .quote_versions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteVersionsLagoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuoteVersionsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .quote_versions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>) {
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
      const { data, error } = await client
        .quote_versions(toValue(params))
        .approve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>) {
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
      const { data, error } = await client.quote_versions(toValue(params)).void.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>) {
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
      const { data, error } = await client.quote_versions(toValue(params)).clone.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.quote_versions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSubscriptionsQueryOptions(
  options?: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}', toValue(params), keyArgs] as const
}

export function getSubscriptionsExternalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsExternalIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{external_id}/lifetime_usage', toValue(params)] as const
}

export function getSubscriptionsExternalIdLifetimeUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdLifetimeUsageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .lifetime_usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdLifetimeUsageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsExternalIdLifetimeUsageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .lifetime_usage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .lifetime_usage.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['lifetime_usage']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/alerts', toValue(params), keyArgs] as const
}

export function getSubscriptionsExternalIdAlertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdAlertsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdAlertsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsExternalIdAlertsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .alerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).alerts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .alerts.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/alerts/{code}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdAlertsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSubscriptionsExternalIdAlertsCodeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .alerts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdAlertsCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdAlertsCodeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .alerts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .alerts(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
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
        .subscriptions(toValue(params))
        .alerts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/entitlements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdEntitlementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdEntitlementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdEntitlementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .entitlements.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['entitlements']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0]>,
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
        .subscriptions(toValue(params))
        .entitlements(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']>[0]
  >,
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
        .subscriptions(toValue(params))
        .entitlements(toValue(params2))
        .privileges(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdFixedChargesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdFixedChargesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .fixed_charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdFixedChargesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdFixedChargesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .fixed_charges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsExternalIdChargesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsExternalIdChargesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .charges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdChargesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsExternalIdChargesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .charges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsExternalIdChargesChargeCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSubscriptionsExternalIdChargesChargeCodeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdChargesChargeCodeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .charges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdChargesChargeCodeFiltersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .charges(toValue(params2))
          .filters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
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
        .subscriptions(toValue(params))
        .charges(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .charges(toValue(params2))
          .filters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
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
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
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
        .subscriptions(toValue(params))
        .charges(toValue(params2))
        .filters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['charges']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .fixed_charges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSubscriptionsExternalIdFixedChargesFixedChargeCodeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .fixed_charges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0]
  >,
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
        .subscriptions(toValue(params))
        .fixed_charges(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
              >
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
        { mutationFn?: unknown }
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

export function getTaxesQueryOptions(options?: Parameters<typeof client.taxes.get>[0]) {
  return {
    queryKey: getTaxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.taxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxes<
  TData = Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
          ReturnType<typeof getTaxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.taxes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.taxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.taxes.post>[0]
            options?: Parameters<typeof client.taxes.post>[1]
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

export function getTaxesCodeQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>) {
  return ['taxes', '/taxes/{code}', toValue(params)] as const
}

export function getTaxesCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>,
  options?: Parameters<ReturnType<typeof client.taxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaxesCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .taxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaxesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxesCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaxesCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .taxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTaxesCodeMutationKey() {
  return ['taxes', '/taxes/{code}', 'PUT'] as const
}

export function getPutTaxesCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>) {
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
      const { data, error } = await client.taxes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>) {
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
      const { data, error } = await client.taxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.taxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsageAttributionTypesQueryOptions(
  options?: Parameters<typeof client.usage_attribution_types.get>[0],
) {
  return {
    queryKey: getUsageAttributionTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usage_attribution_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageAttributionTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage_attribution_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsageAttributionTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usage_attribution_types.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>,
) {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', toValue(params)] as const
}

export function getUsageAttributionTypesCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>,
  options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsageAttributionTypesCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .usage_attribution_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageAttributionTypesCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsageAttributionTypesCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .usage_attribution_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>) {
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
      const { data, error } = await client
        .usage_attribution_types(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>) {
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
      const { data, error } = await client
        .usage_attribution_types(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.usage_attribution_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getWalletsQueryOptions(options?: Parameters<typeof client.wallets.get>[0]) {
  return {
    queryKey: getWalletsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wallets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWallets<
  TData = Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
          ReturnType<typeof getWalletsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wallets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWalletsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wallets.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.wallets.post>[0]
            options?: Parameters<typeof client.wallets.post>[1]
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

export function getWalletsLagoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
) {
  return ['wallets', '/wallets/{lago_id}', toValue(params)] as const
}

export function getWalletsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: Parameters<ReturnType<typeof client.wallets>['get']>[0],
) {
  return {
    queryKey: computed(() => getWalletsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wallets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWalletsLagoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletsLagoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWalletsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wallets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWalletsLagoIdMutationKey() {
  return ['wallets', '/wallets/{lago_id}', 'PUT'] as const
}

export function getPutWalletsLagoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>) {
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
      const { data, error } = await client.wallets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>) {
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
      const { data, error } = await client.wallets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>) {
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
      const { data, error } = await client.wallets(toValue(params)).metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>) {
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
      const { data, error } = await client.wallets(toValue(params)).metadata.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>) {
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
      const { data, error } = await client.wallets(toValue(params)).metadata.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wallets>['metadata']>[0]>,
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
      const { data, error } = await client
        .wallets(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wallets>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
) {
  return ['wallet_transactions', '/wallet_transactions/{lago_id}', toValue(params)] as const
}

export function getWalletTransactionsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getWalletTransactionsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wallet_transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletTransactionsLagoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWalletTransactionsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wallet_transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>) {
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
        .wallet_transactions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.wallet_transactions>['payment_url']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wallet_transactions>['payment_url']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/consumptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWalletTransactionsLagoIdConsumptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getWalletTransactionsLagoIdConsumptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wallet_transactions(toValue(params))
        .consumptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletTransactionsLagoIdConsumptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWalletTransactionsLagoIdConsumptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wallet_transactions(toValue(params))
          .consumptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWalletTransactionsLagoIdFundingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/fundings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWalletTransactionsLagoIdFundingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0],
) {
  return {
    queryKey: computed(() => getWalletTransactionsLagoIdFundingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wallet_transactions(toValue(params))
        .fundings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallet_transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletTransactionsLagoIdFundingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWalletTransactionsLagoIdFundingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wallet_transactions(toValue(params))
          .fundings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWalletsLagoIdWalletTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wallets', '/wallets/{lago_id}/wallet_transactions', toValue(params), keyArgs] as const
}

export function getWalletsLagoIdWalletTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getWalletsLagoIdWalletTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wallets(toValue(params))
        .wallet_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.wallets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletsLagoIdWalletTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWalletsLagoIdWalletTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wallets(toValue(params))
          .wallet_transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksPublicKeyQueryKey() {
  return ['webhooks', '/webhooks/public_key'] as const
}

export function getWebhooksPublicKeyQueryOptions(
  options?: Parameters<typeof client.webhooks.public_key.get>[0],
) {
  return {
    queryKey: getWebhooksPublicKeyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.public_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webhooks.public_key.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksPublicKeyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.public_key.get({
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

export function getWebhooksJsonPublicKeyQueryKey() {
  return ['webhooks', '/webhooks/json_public_key'] as const
}

export function getWebhooksJsonPublicKeyQueryOptions(
  options?: Parameters<typeof client.webhooks.json_public_key.get>[0],
) {
  return {
    queryKey: getWebhooksJsonPublicKeyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.json_public_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJsonPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.json_public_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJsonPublicKeyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.json_public_key.get({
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

export function getWebhookEndpointsQueryKey(
  options?: Parameters<typeof client.webhook_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_endpoints', '/webhook_endpoints', keyArgs] as const
}

export function getWebhookEndpointsQueryOptions(
  options?: Parameters<typeof client.webhook_endpoints.get>[0],
) {
  return {
    queryKey: getWebhookEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhook_endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook_endpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webhook_endpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhookEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhookEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhook_endpoints.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook_endpoints.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.webhook_endpoints.post>[0]
            options?: Parameters<typeof client.webhook_endpoints.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>,
) {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', toValue(params)] as const
}

export function getWebhookEndpointsLagoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhookEndpointsLagoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhook_endpoints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhookEndpointsLagoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWebhookEndpointsLagoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhook_endpoints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>) {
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
      const { data, error } = await client.webhook_endpoints(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>) {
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
      const { data, error } = await client.webhook_endpoints(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
