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

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAnalyticsAlertsRulesQueryKey() {
  return ['analytics', '/analytics/alerts/rules'] as const
}

export function getAnalyticsAlertsRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.alerts.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsAlertsRulesQueryKey>
  >({
    queryKey: getAnalyticsAlertsRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.alerts.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.alerts.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsAlertsRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsAlertsRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.alerts.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsAlertsRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', params] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameQueryKey>
  >({
    queryKey: getAnalyticsAlertsRulesAlertRuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.alerts
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameQueryKey>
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
      ...getAnalyticsAlertsRulesAlertRuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsAlertsRulesAlertRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsAlertsRulesAlertRuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.analytics.alerts.rules>[0]) {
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
      const { data, error } = await client.analytics.alerts.rules(params).put(body, options)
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.analytics.alerts.rules>[0]) {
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
      const { data, error } = await client.analytics.alerts.rules(params).delete(body, options)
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}/alerts', params] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey>
  >({
    queryKey: getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.alerts
        .rules(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey>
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
      ...getAnalyticsAlertsRulesAlertRuleNameAlertsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsAlertsRulesAlertRuleNameAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsAlertsRulesAlertRuleNameAlertsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  params2: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0],
) {
  return [
    'analytics',
    '/analytics/alerts/rules/{alertRuleName}/alerts/{alertId}',
    params,
    params2,
  ] as const
}

export function getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryOptions<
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  params2: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey>
  >({
    queryKey: getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.alerts
        .rules(params)
        .alerts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  params2: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey>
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
      ...getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsAlertsRulesAlertRuleNameAlertsAlertId<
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
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  params2: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnalyticsCatalogsMetricsQueryKey() {
  return ['analytics', '/analytics/catalogs/metrics'] as const
}

export function getAnalyticsCatalogsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsCatalogsMetricsQueryKey>
  >({
    queryKey: getAnalyticsCatalogsMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.catalogs.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsCatalogsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsCatalogsMetrics<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsCatalogsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsCatalogsMetricsMetricNameQueryKey(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
) {
  return ['analytics', '/analytics/catalogs/metrics/{metricName}', params] as const
}

export function getAnalyticsCatalogsMetricsMetricNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
  options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsCatalogsMetricsMetricNameQueryKey>
  >({
    queryKey: getAnalyticsCatalogsMetricsMetricNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.catalogs
        .metrics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsMetricsMetricNameQueryKey>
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
      ...getAnalyticsCatalogsMetricsMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsCatalogsMetricsMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsMetricsMetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsCatalogsMetricsMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnalyticsCatalogsDimensionsQueryKey() {
  return ['analytics', '/analytics/catalogs/dimensions'] as const
}

export function getAnalyticsCatalogsDimensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsCatalogsDimensionsQueryKey>
  >({
    queryKey: getAnalyticsCatalogsDimensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.catalogs.dimensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsDimensionsQueryKey>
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
      ...getAnalyticsCatalogsDimensionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsCatalogsDimensions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsDimensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsCatalogsDimensionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnalyticsCatalogsDimensionsDimensionNameQueryKey(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
) {
  return ['analytics', '/analytics/catalogs/dimensions/{dimensionName}', params] as const
}

export function getAnalyticsCatalogsDimensionsDimensionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
  options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsCatalogsDimensionsDimensionNameQueryKey>
  >({
    queryKey: getAnalyticsCatalogsDimensionsDimensionNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.catalogs
        .dimensions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsDimensionsDimensionNameQueryKey>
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
      ...getAnalyticsCatalogsDimensionsDimensionNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsCatalogsDimensionsDimensionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsCatalogsDimensionsDimensionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsCatalogsDimensionsDimensionNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getAnalyticsEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsEventsQueryKey>
  >({
    queryKey: getAnalyticsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsEventsIdQueryKey(
  params: Parameters<typeof client.analytics.events>[0],
) {
  return ['analytics', '/analytics/events/{id}', params] as const
}

export function getAnalyticsEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.events>[0],
  options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsEventsIdQueryKey>
  >({
    queryKey: getAnalyticsEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsForwardersQueryKey() {
  return ['analytics', '/analytics/forwarders'] as const
}

export function getAnalyticsForwardersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.forwarders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.forwarders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsForwardersQueryKey>
  >({
    queryKey: getAnalyticsForwardersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.forwarders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsForwardersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.forwarders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsForwardersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsForwarders<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.forwarders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsForwardersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.forwarders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsForwardersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.analytics.forwarders>[0],
) {
  return ['analytics', '/analytics/forwarders/{forwarderName}', params] as const
}

export function getAnalyticsForwardersForwarderNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsForwardersForwarderNameQueryKey>
  >({
    queryKey: getAnalyticsForwardersForwarderNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics
        .forwarders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsForwardersForwarderNameQueryKey>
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
      ...getAnalyticsForwardersForwarderNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsForwardersForwarderName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsForwardersForwarderNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsForwardersForwarderNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.analytics.forwarders>[0]) {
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
      const { data, error } = await client.analytics.forwarders(params).put(body, options)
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
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.analytics.forwarders>[0]) {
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
      const { data, error } = await client.analytics.forwarders(params).delete(body, options)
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
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    mutation?: Omit<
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

export function getAnalyticsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.metrics.get>>['error'], null>,
>(options: Parameters<typeof client.analytics.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsMetricsQueryKey>
  >({
    queryKey: getAnalyticsMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAnalyticsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAnalyticsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
