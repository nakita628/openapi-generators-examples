import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getGetAnalyticsAlertsRulesKey() {
  return ['analytics', '/analytics/alerts/rules'] as const
}

export function useGetAnalyticsAlertsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.alerts.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsAlertsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.alerts.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.alerts.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnalyticsAlertsRulesKey() {
  return ['analytics', '/analytics/alerts/rules', 'POST'] as const
}

export function usePostAnalyticsAlertsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analytics.alerts.rules.post>[0]
      options?: Parameters<typeof client.analytics.alerts.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalyticsAlertsRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.analytics.alerts.rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analytics.alerts.rules.post>[0]
        options?: Parameters<typeof client.analytics.alerts.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analytics.alerts.rules.post>[0]
            options?: Parameters<typeof client.analytics.alerts.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.alerts.rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyticsAlertsRulesAlertRuleNameKey(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', params] as const
}

export function useGetAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnalyticsAlertsRulesAlertRuleNameKey() {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', 'PUT'] as const
}

export function usePutAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnalyticsAlertsRulesAlertRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAnalyticsAlertsRulesAlertRuleNameKey() {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}', 'DELETE'] as const
}

export function useDeleteAnalyticsAlertsRulesAlertRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnalyticsAlertsRulesAlertRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyticsAlertsRulesAlertRuleNameAlertsKey(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
) {
  return ['analytics', '/analytics/alerts/rules/{alertRuleName}/alerts', params] as const
}

export function useGetAnalyticsAlertsRulesAlertRuleNameAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsAlertsRulesAlertRuleNameAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.alerts.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdKey(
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

export function useGetAnalyticsAlertsRulesAlertRuleNameAlertsAlertId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .alerts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsAlertsRulesAlertRuleNameAlertsAlertId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analytics.alerts.rules>['alerts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.alerts
          .rules(params)
          .alerts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsCatalogsMetricsKey() {
  return ['analytics', '/analytics/catalogs/metrics'] as const
}

export function useGetAnalyticsCatalogsMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsMetricsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsCatalogsMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.catalogs.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsMetricsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.catalogs.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsCatalogsMetricsMetricNameKey(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
) {
  return ['analytics', '/analytics/catalogs/metrics/{metricName}', params] as const
}

export function useGetAnalyticsCatalogsMetricsMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsMetricsMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.metrics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsCatalogsMetricsMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.metrics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.metrics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsMetricsMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.metrics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsCatalogsDimensionsKey() {
  return ['analytics', '/analytics/catalogs/dimensions'] as const
}

export function useGetAnalyticsCatalogsDimensions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsDimensionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.dimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsCatalogsDimensions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.catalogs.dimensions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsDimensionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.catalogs.dimensions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs.dimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsCatalogsDimensionsDimensionNameKey(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
) {
  return ['analytics', '/analytics/catalogs/dimensions/{dimensionName}', params] as const
}

export function useGetAnalyticsCatalogsDimensionsDimensionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsDimensionsDimensionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs
          .dimensions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsCatalogsDimensionsDimensionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.catalogs.dimensions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsCatalogsDimensionsDimensionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.catalogs.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.catalogs
          .dimensions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsEventsKey(
  options?: Parameters<typeof client.analytics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/events', keyArgs] as const
}

export function useGetAnalyticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsEventsIdKey(params: Parameters<typeof client.analytics.events>[0]) {
  return ['analytics', '/analytics/events/{id}', params] as const
}

export function useGetAnalyticsEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsEventsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsEventsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsForwardersKey() {
  return ['analytics', '/analytics/forwarders'] as const
}

export function useGetAnalyticsForwarders<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.forwarders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.forwarders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsForwardersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analytics.forwarders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.forwarders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsForwarders<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.forwarders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.forwarders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsForwardersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analytics.forwarders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.forwarders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnalyticsForwardersKey() {
  return ['analytics', '/analytics/forwarders', 'POST'] as const
}

export function usePostAnalyticsForwarders<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.forwarders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.forwarders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analytics.forwarders.post>[0]
      options?: Parameters<typeof client.analytics.forwarders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalyticsForwardersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.analytics.forwarders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analytics.forwarders.post>[0]
        options?: Parameters<typeof client.analytics.forwarders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analytics.forwarders.post>[0]
            options?: Parameters<typeof client.analytics.forwarders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.forwarders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyticsForwardersForwarderNameKey(
  params: Parameters<typeof client.analytics.forwarders>[0],
) {
  return ['analytics', '/analytics/forwarders/{forwarderName}', params] as const
}

export function useGetAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsForwardersForwarderNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.forwarders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analytics.forwarders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsForwardersForwarderNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.forwarders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnalyticsForwardersForwarderNameKey() {
  return ['analytics', '/analytics/forwarders/{forwarderName}', 'PUT'] as const
}

export function usePutAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnalyticsForwardersForwarderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.forwarders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.forwarders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAnalyticsForwardersForwarderNameKey() {
  return ['analytics', '/analytics/forwarders/{forwarderName}', 'DELETE'] as const
}

export function useDeleteAnalyticsForwardersForwarderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.forwarders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnalyticsForwardersForwarderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analytics.forwarders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analytics.forwarders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics
          .forwarders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyticsMetricsKey(
  options: Parameters<typeof client.analytics.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/metrics', keyArgs] as const
}

export function useGetAnalyticsMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.metrics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.analytics.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.metrics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.analytics.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analytics.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
