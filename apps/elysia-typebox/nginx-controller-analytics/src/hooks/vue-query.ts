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

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAnalyticsAlertsRulesQueryKey() {
  return ['analytics', '/analytics/alerts/rules'] as const
}

export function getAnalyticsAlertsRulesQueryOptions(
  options?: Parameters<typeof client.analytics.alerts.rules.get>[0],
) {
  return {
    queryKey: getAnalyticsAlertsRulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.alerts.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsAlertsRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsAlertsRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.alerts.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsAlertsRulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.alerts.rules.get({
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

export function getPostAnalyticsAlertsRulesMutationKey() {
  return ['analytics', '/analytics/alerts/rules', 'POST'] as const
}

export function getPostAnalyticsAlertsRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.alerts.rules.post>[0]
      options?: Parameters<typeof client.analytics.alerts.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsAlertsRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.alerts.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsAlertsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.alerts.rules.post>[0]
            options?: Parameters<typeof client.analytics.alerts.rules.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsAlertsRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyticsAlertsRulesAlertRuleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', toValue(params)] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsAlertsRulesAlertRuleNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.alerts
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsAlertsRulesAlertRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsAlertsRulesAlertRuleNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.alerts
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnalyticsAlertsRulesAlertRuleNameMutationKey() {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', 'PUT'] as const
}

export function getPutAnalyticsAlertsRulesAlertRuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyticsAlertsRulesAlertRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.alerts
        .rules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnalyticsAlertsRulesAlertRuleNameMutationOptions<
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

export function getDeleteAnalyticsAlertsRulesAlertRuleNameMutationKey() {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', 'DELETE'] as const
}

export function getDeleteAnalyticsAlertsRulesAlertRuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalyticsAlertsRulesAlertRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.alerts
        .rules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnalyticsAlertsRulesAlertRuleNameMutationOptions<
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

export function getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}/alerts', toValue(params)] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.alerts
        .rules(toValue(params))
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsAlertsRulesAlertRuleNameAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.alerts
          .rules(toValue(params))
          .alerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0]
  >,
) {
  return [
    'analytics',
    '/analytics/alerts/rules/{alertRuleName}/alerts/{alertId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.alerts
        .rules(toValue(params))
        .alerts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsAlertsRulesAlertRuleNameAlertsAlertId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.alerts.rules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.alerts
          .rules(toValue(params))
          .alerts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsCatalogsMetricsQueryKey() {
  return ['analytics', '/analytics/catalogs/metrics'] as const
}

export function getAnalyticsCatalogsMetricsQueryOptions(
  options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0],
) {
  return {
    queryKey: getAnalyticsCatalogsMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.catalogs.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsCatalogsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsCatalogsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsCatalogsMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.catalogs.metrics.get({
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

export function getAnalyticsCatalogsMetricsMetricNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.metrics>[0]>,
) {
  return ['analytics', '/analytics/catalogs/metrics/{metricName}', toValue(params)] as const
}

export function getAnalyticsCatalogsMetricsMetricNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.metrics>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsCatalogsMetricsMetricNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.catalogs
        .metrics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsCatalogsMetricsMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.metrics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsCatalogsMetricsMetricNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsCatalogsMetricsMetricNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.catalogs
          .metrics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsCatalogsDimensionsQueryKey() {
  return ['analytics', '/analytics/catalogs/dimensions'] as const
}

export function getAnalyticsCatalogsDimensionsQueryOptions(
  options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0],
) {
  return {
    queryKey: getAnalyticsCatalogsDimensionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.catalogs.dimensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsCatalogsDimensions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsCatalogsDimensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsCatalogsDimensionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.catalogs.dimensions.get({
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

export function getAnalyticsCatalogsDimensionsDimensionNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.dimensions>[0]>,
) {
  return ['analytics', '/analytics/catalogs/dimensions/{dimensionName}', toValue(params)] as const
}

export function getAnalyticsCatalogsDimensionsDimensionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.dimensions>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsCatalogsDimensionsDimensionNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.catalogs
        .dimensions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsCatalogsDimensionsDimensionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.catalogs.dimensions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsCatalogsDimensionsDimensionNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsCatalogsDimensionsDimensionNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.catalogs
          .dimensions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsEventsQueryKey(
  options?: Parameters<typeof client.analytics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/events', keyArgs] as const
}

export function getAnalyticsEventsQueryOptions(
  options?: Parameters<typeof client.analytics.events.get>[0],
) {
  return {
    queryKey: getAnalyticsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.events.get({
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

export function getAnalyticsEventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.events>[0]>,
) {
  return ['analytics', '/analytics/events/{id}', toValue(params)] as const
}

export function getAnalyticsEventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.events>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsEventsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsEventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsEventsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsForwardersQueryKey() {
  return ['analytics', '/analytics/forwarders'] as const
}

export function getAnalyticsForwardersQueryOptions(
  options?: Parameters<typeof client.analytics.forwarders.get>[0],
) {
  return {
    queryKey: getAnalyticsForwardersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.forwarders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsForwarders<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsForwardersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.forwarders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsForwardersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.forwarders.get({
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

export function getPostAnalyticsForwardersMutationKey() {
  return ['analytics', '/analytics/forwarders', 'POST'] as const
}

export function getPostAnalyticsForwardersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.forwarders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.forwarders.post>[0]
      options?: Parameters<typeof client.analytics.forwarders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsForwardersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.forwarders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsForwarders<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.forwarders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.forwarders.post>[0]
            options?: Parameters<typeof client.analytics.forwarders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsForwardersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyticsForwardersForwarderNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>,
) {
  return ['analytics', '/analytics/forwarders/{forwarderName}', toValue(params)] as const
}

export function getAnalyticsForwardersForwarderNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsForwardersForwarderNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics
        .forwarders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsForwardersForwarderName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsForwardersForwarderNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsForwardersForwarderNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics
          .forwarders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnalyticsForwardersForwarderNameMutationKey() {
  return ['analytics', '/analytics/forwarders/{forwarderName}', 'PUT'] as const
}

export function getPutAnalyticsForwardersForwarderNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyticsForwardersForwarderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.forwarders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnalyticsForwardersForwarderNameMutationOptions<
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

export function getDeleteAnalyticsForwardersForwarderNameMutationKey() {
  return ['analytics', '/analytics/forwarders/{forwarderName}', 'DELETE'] as const
}

export function getDeleteAnalyticsForwardersForwarderNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalyticsForwardersForwarderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics
        .forwarders(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.forwarders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnalyticsForwardersForwarderNameMutationOptions<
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

export function getAnalyticsMetricsQueryKey(
  options: Parameters<typeof client.analytics.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/metrics', keyArgs] as const
}

export function getAnalyticsMetricsQueryOptions(
  options: Parameters<typeof client.analytics.metrics.get>[0],
) {
  return {
    queryKey: getAnalyticsMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.metrics.get({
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
