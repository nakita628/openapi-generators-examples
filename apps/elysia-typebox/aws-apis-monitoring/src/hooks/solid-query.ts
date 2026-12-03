import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionDeleteAlarmsKey() {
  return ['#Action=DeleteAlarms'] as const
}

export function getActionDeleteAnomalyDetectorKey() {
  return ['#Action=DeleteAnomalyDetector'] as const
}

export function getActionDeleteDashboardsKey() {
  return ['#Action=DeleteDashboards'] as const
}

export function getActionDeleteInsightRulesKey() {
  return ['#Action=DeleteInsightRules'] as const
}

export function getActionDeleteMetricStreamKey() {
  return ['#Action=DeleteMetricStream'] as const
}

export function getActionDescribeAlarmHistoryKey() {
  return ['#Action=DescribeAlarmHistory'] as const
}

export function getActionDescribeAlarmsKey() {
  return ['#Action=DescribeAlarms'] as const
}

export function getActionDescribeAlarmsForMetricKey() {
  return ['#Action=DescribeAlarmsForMetric'] as const
}

export function getActionDescribeAnomalyDetectorsKey() {
  return ['#Action=DescribeAnomalyDetectors'] as const
}

export function getActionDescribeInsightRulesKey() {
  return ['#Action=DescribeInsightRules'] as const
}

export function getActionDisableAlarmActionsKey() {
  return ['#Action=DisableAlarmActions'] as const
}

export function getActionDisableInsightRulesKey() {
  return ['#Action=DisableInsightRules'] as const
}

export function getActionEnableAlarmActionsKey() {
  return ['#Action=EnableAlarmActions'] as const
}

export function getActionEnableInsightRulesKey() {
  return ['#Action=EnableInsightRules'] as const
}

export function getActionGetDashboardKey() {
  return ['#Action=GetDashboard'] as const
}

export function getActionGetInsightRuleReportKey() {
  return ['#Action=GetInsightRuleReport'] as const
}

export function getActionGetMetricDataKey() {
  return ['#Action=GetMetricData'] as const
}

export function getActionGetMetricStatisticsKey() {
  return ['#Action=GetMetricStatistics'] as const
}

export function getActionGetMetricStreamKey() {
  return ['#Action=GetMetricStream'] as const
}

export function getActionGetMetricWidgetImageKey() {
  return ['#Action=GetMetricWidgetImage'] as const
}

export function getActionListDashboardsKey() {
  return ['#Action=ListDashboards'] as const
}

export function getActionListManagedInsightRulesKey() {
  return ['#Action=ListManagedInsightRules'] as const
}

export function getActionListMetricStreamsKey() {
  return ['#Action=ListMetricStreams'] as const
}

export function getActionListMetricsKey() {
  return ['#Action=ListMetrics'] as const
}

export function getActionListTagsForResourceKey() {
  return ['#Action=ListTagsForResource'] as const
}

export function getActionPutAnomalyDetectorKey() {
  return ['#Action=PutAnomalyDetector'] as const
}

export function getActionPutCompositeAlarmKey() {
  return ['#Action=PutCompositeAlarm'] as const
}

export function getActionPutDashboardKey() {
  return ['#Action=PutDashboard'] as const
}

export function getActionPutInsightRuleKey() {
  return ['#Action=PutInsightRule'] as const
}

export function getActionPutManagedInsightRulesKey() {
  return ['#Action=PutManagedInsightRules'] as const
}

export function getActionPutMetricAlarmKey() {
  return ['#Action=PutMetricAlarm'] as const
}

export function getActionPutMetricDataKey() {
  return ['#Action=PutMetricData'] as const
}

export function getActionPutMetricStreamKey() {
  return ['#Action=PutMetricStream'] as const
}

export function getActionSetAlarmStateKey() {
  return ['#Action=SetAlarmState'] as const
}

export function getActionStartMetricStreamsKey() {
  return ['#Action=StartMetricStreams'] as const
}

export function getActionStopMetricStreamsKey() {
  return ['#Action=StopMetricStreams'] as const
}

export function getActionTagResourceKey() {
  return ['#Action=TagResource'] as const
}

export function getActionUntagResourceKey() {
  return ['#Action=UntagResource'] as const
}

export function getActionDeleteAlarmsQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAlarms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAlarms', '/#Action=DeleteAlarms', keyArgs] as const
}

export function getActionDeleteAlarmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAlarms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAlarmsQueryKey>
  >({
    queryKey: getActionDeleteAlarmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAlarms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteAlarms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteAlarmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAlarms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteAlarmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteAlarmsMutationKey() {
  return ['#Action=DeleteAlarms', '/#Action=DeleteAlarms', 'POST'] as const
}

export function getPostActionDeleteAlarmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAlarms']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAlarms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAlarmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAlarms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteAlarms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAlarms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteAlarms']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteAlarms']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteAlarmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteAnomalyDetectorQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAnomalyDetector', '/#Action=DeleteAnomalyDetector', keyArgs] as const
}

export function getActionDeleteAnomalyDetectorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAnomalyDetectorQueryKey>
  >({
    queryKey: getActionDeleteAnomalyDetectorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAnomalyDetector'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteAnomalyDetector<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteAnomalyDetectorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteAnomalyDetectorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteAnomalyDetectorMutationKey() {
  return ['#Action=DeleteAnomalyDetector', '/#Action=DeleteAnomalyDetector', 'POST'] as const
}

export function getPostActionDeleteAnomalyDetectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAnomalyDetector'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteAnomalyDetector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAnomalyDetector']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteAnomalyDetector']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteAnomalyDetectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteDashboardsQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDashboards', '/#Action=DeleteDashboards', keyArgs] as const
}

export function getActionDeleteDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteDashboards']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteDashboardsQueryKey>
  >({
    queryKey: getActionDeleteDashboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteDashboards'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteDashboards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteDashboardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDashboards']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteDashboardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteDashboardsMutationKey() {
  return ['#Action=DeleteDashboards', '/#Action=DeleteDashboards', 'POST'] as const
}

export function getPostActionDeleteDashboardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDashboards']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDashboards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDashboards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteDashboards<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDashboards']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDashboards']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDashboards']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteDashboardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteInsightRules', '/#Action=DeleteInsightRules', keyArgs] as const
}

export function getActionDeleteInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteInsightRulesQueryKey>
  >({
    queryKey: getActionDeleteInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteInsightRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteInsightRulesMutationKey() {
  return ['#Action=DeleteInsightRules', '/#Action=DeleteInsightRules', 'POST'] as const
}

export function getPostActionDeleteInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteMetricStreamQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteMetricStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteMetricStream', '/#Action=DeleteMetricStream', keyArgs] as const
}

export function getActionDeleteMetricStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteMetricStream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteMetricStreamQueryKey>
  >({
    queryKey: getActionDeleteMetricStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteMetricStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteMetricStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteMetricStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteMetricStream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteMetricStreamQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteMetricStreamMutationKey() {
  return ['#Action=DeleteMetricStream', '/#Action=DeleteMetricStream', 'POST'] as const
}

export function getPostActionDeleteMetricStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteMetricStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteMetricStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteMetricStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteMetricStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteMetricStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteMetricStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteMetricStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteMetricStream']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteMetricStreamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeAlarmHistoryQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAlarmHistory', '/#Action=DescribeAlarmHistory', keyArgs] as const
}

export function getActionDescribeAlarmHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAlarmHistoryQueryKey>
  >({
    queryKey: getActionDescribeAlarmHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAlarmHistory'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAlarmHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAlarmHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeAlarmHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeAlarmHistoryMutationKey() {
  return ['#Action=DescribeAlarmHistory', '/#Action=DescribeAlarmHistory', 'POST'] as const
}

export function getPostActionDescribeAlarmHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAlarmHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAlarmHistory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAlarmHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmHistory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAlarmHistory']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAlarmHistoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeAlarmsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAlarms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAlarms', '/#Action=DescribeAlarms', keyArgs] as const
}

export function getActionDescribeAlarmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAlarms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAlarmsQueryKey>
  >({
    queryKey: getActionDescribeAlarmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAlarms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAlarms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAlarmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAlarms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeAlarmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeAlarmsMutationKey() {
  return ['#Action=DescribeAlarms', '/#Action=DescribeAlarms', 'POST'] as const
}

export function getPostActionDescribeAlarmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAlarms']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAlarms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAlarmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAlarms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAlarms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAlarms']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAlarms']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAlarmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeAlarmsForMetricQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAlarmsForMetric', '/#Action=DescribeAlarmsForMetric', keyArgs] as const
}

export function getActionDescribeAlarmsForMetricQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAlarmsForMetricQueryKey>
  >({
    queryKey: getActionDescribeAlarmsForMetricQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAlarmsForMetric'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAlarmsForMetric<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAlarmsForMetricQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAlarmsForMetricQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAlarmsForMetricMutationKey() {
  return ['#Action=DescribeAlarmsForMetric', '/#Action=DescribeAlarmsForMetric', 'POST'] as const
}

export function getPostActionDescribeAlarmsForMetricMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAlarmsForMetricMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAlarmsForMetric'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAlarmsForMetric<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAlarmsForMetric']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAlarmsForMetricMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeAnomalyDetectorsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAnomalyDetectors', '/#Action=DescribeAnomalyDetectors', keyArgs] as const
}

export function getActionDescribeAnomalyDetectorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAnomalyDetectorsQueryKey>
  >({
    queryKey: getActionDescribeAnomalyDetectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAnomalyDetectors'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAnomalyDetectors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAnomalyDetectorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAnomalyDetectorsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAnomalyDetectorsMutationKey() {
  return ['#Action=DescribeAnomalyDetectors', '/#Action=DescribeAnomalyDetectors', 'POST'] as const
}

export function getPostActionDescribeAnomalyDetectorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAnomalyDetectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAnomalyDetectors'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAnomalyDetectors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAnomalyDetectors']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAnomalyDetectorsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeInsightRules', '/#Action=DescribeInsightRules', keyArgs] as const
}

export function getActionDescribeInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeInsightRulesQueryKey>
  >({
    queryKey: getActionDescribeInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeInsightRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeInsightRulesMutationKey() {
  return ['#Action=DescribeInsightRules', '/#Action=DescribeInsightRules', 'POST'] as const
}

export function getPostActionDescribeInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDisableAlarmActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DisableAlarmActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableAlarmActions', '/#Action=DisableAlarmActions', keyArgs] as const
}

export function getActionDisableAlarmActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisableAlarmActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableAlarmActionsQueryKey>
  >({
    queryKey: getActionDisableAlarmActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableAlarmActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDisableAlarmActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDisableAlarmActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableAlarmActions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDisableAlarmActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDisableAlarmActionsMutationKey() {
  return ['#Action=DisableAlarmActions', '/#Action=DisableAlarmActions', 'POST'] as const
}

export function getPostActionDisableAlarmActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisableAlarmActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableAlarmActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableAlarmActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableAlarmActions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDisableAlarmActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableAlarmActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DisableAlarmActions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisableAlarmActions']['post']>[1]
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
    const mutationDefaults = getPostActionDisableAlarmActionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDisableInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=DisableInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableInsightRules', '/#Action=DisableInsightRules', keyArgs] as const
}

export function getActionDisableInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisableInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableInsightRulesQueryKey>
  >({
    queryKey: getActionDisableInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDisableInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDisableInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDisableInsightRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDisableInsightRulesMutationKey() {
  return ['#Action=DisableInsightRules', '/#Action=DisableInsightRules', 'POST'] as const
}

export function getPostActionDisableInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisableInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDisableInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DisableInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisableInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionDisableInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionEnableAlarmActionsQueryKey(
  options: Parameters<(typeof client)['#Action=EnableAlarmActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableAlarmActions', '/#Action=EnableAlarmActions', keyArgs] as const
}

export function getActionEnableAlarmActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableAlarmActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableAlarmActionsQueryKey>
  >({
    queryKey: getActionEnableAlarmActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableAlarmActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionEnableAlarmActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionEnableAlarmActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableAlarmActions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionEnableAlarmActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionEnableAlarmActionsMutationKey() {
  return ['#Action=EnableAlarmActions', '/#Action=EnableAlarmActions', 'POST'] as const
}

export function getPostActionEnableAlarmActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableAlarmActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableAlarmActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableAlarmActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableAlarmActions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionEnableAlarmActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableAlarmActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=EnableAlarmActions']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnableAlarmActions']['post']>[1]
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
    const mutationDefaults = getPostActionEnableAlarmActionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionEnableInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=EnableInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableInsightRules', '/#Action=EnableInsightRules', keyArgs] as const
}

export function getActionEnableInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableInsightRulesQueryKey>
  >({
    queryKey: getActionEnableInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionEnableInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionEnableInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionEnableInsightRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionEnableInsightRulesMutationKey() {
  return ['#Action=EnableInsightRules', '/#Action=EnableInsightRules', 'POST'] as const
}

export function getPostActionEnableInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionEnableInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=EnableInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnableInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionEnableInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetDashboardQueryKey(
  options: Parameters<(typeof client)['#Action=GetDashboard']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetDashboard', '/#Action=GetDashboard', keyArgs] as const
}

export function getActionGetDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetDashboard']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetDashboardQueryKey>
  >({
    queryKey: getActionGetDashboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetDashboard'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetDashboard']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetDashboardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetDashboardMutationKey() {
  return ['#Action=GetDashboard', '/#Action=GetDashboard', 'POST'] as const
}

export function getPostActionGetDashboardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetDashboard']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetDashboard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetDashboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetDashboard'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetDashboard']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetDashboard']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetDashboard']['post']>[1]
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
    const mutationDefaults = getPostActionGetDashboardMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetInsightRuleReportQueryKey(
  options: Parameters<(typeof client)['#Action=GetInsightRuleReport']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetInsightRuleReport', '/#Action=GetInsightRuleReport', keyArgs] as const
}

export function getActionGetInsightRuleReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetInsightRuleReport']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetInsightRuleReportQueryKey>
  >({
    queryKey: getActionGetInsightRuleReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetInsightRuleReport'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetInsightRuleReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetInsightRuleReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetInsightRuleReport']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetInsightRuleReportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetInsightRuleReportMutationKey() {
  return ['#Action=GetInsightRuleReport', '/#Action=GetInsightRuleReport', 'POST'] as const
}

export function getPostActionGetInsightRuleReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetInsightRuleReport']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetInsightRuleReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetInsightRuleReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetInsightRuleReport'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetInsightRuleReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetInsightRuleReport']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetInsightRuleReport']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetInsightRuleReport']['post']>[1]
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
    const mutationDefaults = getPostActionGetInsightRuleReportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetMetricDataQueryKey(
  options: Parameters<(typeof client)['#Action=GetMetricData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetMetricData', '/#Action=GetMetricData', keyArgs] as const
}

export function getActionGetMetricDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetMetricData']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetMetricDataQueryKey>
  >({
    queryKey: getActionGetMetricDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetMetricData'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetMetricData<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetMetricDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMetricData']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetMetricDataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetMetricDataMutationKey() {
  return ['#Action=GetMetricData', '/#Action=GetMetricData', 'POST'] as const
}

export function getPostActionGetMetricDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetMetricData']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetMetricData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetMetricData'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetMetricData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricData']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetMetricData']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetMetricData']['post']>[1]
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
    const mutationDefaults = getPostActionGetMetricDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetMetricStatisticsQueryKey(
  options: Parameters<(typeof client)['#Action=GetMetricStatistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetMetricStatistics', '/#Action=GetMetricStatistics', keyArgs] as const
}

export function getActionGetMetricStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetMetricStatistics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetMetricStatisticsQueryKey>
  >({
    queryKey: getActionGetMetricStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetMetricStatistics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetMetricStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetMetricStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMetricStatistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetMetricStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetMetricStatisticsMutationKey() {
  return ['#Action=GetMetricStatistics', '/#Action=GetMetricStatistics', 'POST'] as const
}

export function getPostActionGetMetricStatisticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetMetricStatistics']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetMetricStatistics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetMetricStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetMetricStatistics'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetMetricStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricStatistics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetMetricStatistics']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetMetricStatistics']['post']>[1]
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
    const mutationDefaults = getPostActionGetMetricStatisticsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetMetricStreamQueryKey(
  options: Parameters<(typeof client)['#Action=GetMetricStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetMetricStream', '/#Action=GetMetricStream', keyArgs] as const
}

export function getActionGetMetricStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetMetricStream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetMetricStreamQueryKey>
  >({
    queryKey: getActionGetMetricStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetMetricStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetMetricStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetMetricStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMetricStream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetMetricStreamQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetMetricStreamMutationKey() {
  return ['#Action=GetMetricStream', '/#Action=GetMetricStream', 'POST'] as const
}

export function getPostActionGetMetricStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetMetricStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetMetricStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetMetricStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetMetricStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetMetricStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetMetricStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetMetricStream']['post']>[1]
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
    const mutationDefaults = getPostActionGetMetricStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetMetricWidgetImageQueryKey(
  options: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetMetricWidgetImage', '/#Action=GetMetricWidgetImage', keyArgs] as const
}

export function getActionGetMetricWidgetImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetMetricWidgetImageQueryKey>
  >({
    queryKey: getActionGetMetricWidgetImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetMetricWidgetImage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetMetricWidgetImage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetMetricWidgetImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetMetricWidgetImageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetMetricWidgetImageMutationKey() {
  return ['#Action=GetMetricWidgetImage', '/#Action=GetMetricWidgetImage', 'POST'] as const
}

export function getPostActionGetMetricWidgetImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetMetricWidgetImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetMetricWidgetImage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetMetricWidgetImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetMetricWidgetImage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetMetricWidgetImage']['post']>[1]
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
    const mutationDefaults = getPostActionGetMetricWidgetImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListDashboardsQueryKey(
  options: Parameters<(typeof client)['#Action=ListDashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListDashboards', '/#Action=ListDashboards', keyArgs] as const
}

export function getActionListDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListDashboards']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListDashboardsQueryKey>
  >({
    queryKey: getActionListDashboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListDashboards'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListDashboards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListDashboardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListDashboards']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListDashboardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListDashboardsMutationKey() {
  return ['#Action=ListDashboards', '/#Action=ListDashboards', 'POST'] as const
}

export function getPostActionListDashboardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListDashboards']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListDashboards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListDashboards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListDashboards<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDashboards']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListDashboards']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListDashboards']['post']>[1]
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
    const mutationDefaults = getPostActionListDashboardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListManagedInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=ListManagedInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListManagedInsightRules', '/#Action=ListManagedInsightRules', keyArgs] as const
}

export function getActionListManagedInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListManagedInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListManagedInsightRulesQueryKey>
  >({
    queryKey: getActionListManagedInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListManagedInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListManagedInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListManagedInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListManagedInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListManagedInsightRulesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionListManagedInsightRulesMutationKey() {
  return ['#Action=ListManagedInsightRules', '/#Action=ListManagedInsightRules', 'POST'] as const
}

export function getPostActionListManagedInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListManagedInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListManagedInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListManagedInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListManagedInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListManagedInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListManagedInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListManagedInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListManagedInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionListManagedInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListMetricStreamsQueryKey(
  options: Parameters<(typeof client)['#Action=ListMetricStreams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMetricStreams', '/#Action=ListMetricStreams', keyArgs] as const
}

export function getActionListMetricStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListMetricStreams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListMetricStreamsQueryKey>
  >({
    queryKey: getActionListMetricStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListMetricStreams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListMetricStreams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListMetricStreamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMetricStreams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListMetricStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListMetricStreamsMutationKey() {
  return ['#Action=ListMetricStreams', '/#Action=ListMetricStreams', 'POST'] as const
}

export function getPostActionListMetricStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListMetricStreams']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMetricStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListMetricStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListMetricStreams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListMetricStreams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMetricStreams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListMetricStreams']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListMetricStreams']['post']>[1]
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
    const mutationDefaults = getPostActionListMetricStreamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListMetricsQueryKey(
  options: Parameters<(typeof client)['#Action=ListMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListMetrics', '/#Action=ListMetrics', keyArgs] as const
}

export function getActionListMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListMetrics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListMetricsQueryKey>
  >({
    queryKey: getActionListMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListMetrics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListMetrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListMetricsMutationKey() {
  return ['#Action=ListMetrics', '/#Action=ListMetrics', 'POST'] as const
}

export function getPostActionListMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListMetrics']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListMetrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListMetrics'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListMetrics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListMetrics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListMetrics']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListMetrics']['post']>[1]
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
    const mutationDefaults = getPostActionListMetricsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListTagsForResourceQueryKey(
  options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', keyArgs] as const
}

export function getActionListTagsForResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTagsForResourceQueryKey>
  >({
    queryKey: getActionListTagsForResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListTagsForResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListTagsForResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListTagsForResourceMutationKey() {
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', 'POST'] as const
}

export function getPostActionListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListTagsForResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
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
    const mutationDefaults = getPostActionListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutAnomalyDetectorQueryKey(
  options: Parameters<(typeof client)['#Action=PutAnomalyDetector']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutAnomalyDetector', '/#Action=PutAnomalyDetector', keyArgs] as const
}

export function getActionPutAnomalyDetectorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutAnomalyDetector']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutAnomalyDetectorQueryKey>
  >({
    queryKey: getActionPutAnomalyDetectorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutAnomalyDetector'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutAnomalyDetector<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutAnomalyDetectorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutAnomalyDetector']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutAnomalyDetectorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutAnomalyDetectorMutationKey() {
  return ['#Action=PutAnomalyDetector', '/#Action=PutAnomalyDetector', 'POST'] as const
}

export function getPostActionPutAnomalyDetectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutAnomalyDetector']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutAnomalyDetector']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutAnomalyDetector'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutAnomalyDetector<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutAnomalyDetector']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutAnomalyDetector']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutAnomalyDetector']['post']>[1]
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
    const mutationDefaults = getPostActionPutAnomalyDetectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutCompositeAlarmQueryKey(
  options: Parameters<(typeof client)['#Action=PutCompositeAlarm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutCompositeAlarm', '/#Action=PutCompositeAlarm', keyArgs] as const
}

export function getActionPutCompositeAlarmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutCompositeAlarm']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutCompositeAlarmQueryKey>
  >({
    queryKey: getActionPutCompositeAlarmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutCompositeAlarm'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutCompositeAlarm<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutCompositeAlarmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutCompositeAlarm']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutCompositeAlarmQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutCompositeAlarmMutationKey() {
  return ['#Action=PutCompositeAlarm', '/#Action=PutCompositeAlarm', 'POST'] as const
}

export function getPostActionPutCompositeAlarmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutCompositeAlarm']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutCompositeAlarm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutCompositeAlarmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutCompositeAlarm'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutCompositeAlarm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutCompositeAlarm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutCompositeAlarm']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutCompositeAlarm']['post']>[1]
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
    const mutationDefaults = getPostActionPutCompositeAlarmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutDashboardQueryKey(
  options: Parameters<(typeof client)['#Action=PutDashboard']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutDashboard', '/#Action=PutDashboard', keyArgs] as const
}

export function getActionPutDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutDashboard']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutDashboardQueryKey>
  >({
    queryKey: getActionPutDashboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutDashboard'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutDashboard']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutDashboardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutDashboardMutationKey() {
  return ['#Action=PutDashboard', '/#Action=PutDashboard', 'POST'] as const
}

export function getPostActionPutDashboardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutDashboard']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutDashboard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutDashboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutDashboard'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutDashboard']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutDashboard']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutDashboard']['post']>[1]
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
    const mutationDefaults = getPostActionPutDashboardMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutInsightRuleQueryKey(
  options: Parameters<(typeof client)['#Action=PutInsightRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutInsightRule', '/#Action=PutInsightRule', keyArgs] as const
}

export function getActionPutInsightRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutInsightRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutInsightRuleQueryKey>
  >({
    queryKey: getActionPutInsightRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutInsightRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutInsightRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutInsightRuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutInsightRule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutInsightRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutInsightRuleMutationKey() {
  return ['#Action=PutInsightRule', '/#Action=PutInsightRule', 'POST'] as const
}

export function getPostActionPutInsightRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutInsightRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutInsightRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutInsightRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutInsightRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutInsightRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutInsightRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutInsightRule']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutInsightRule']['post']>[1]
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
    const mutationDefaults = getPostActionPutInsightRuleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutManagedInsightRulesQueryKey(
  options: Parameters<(typeof client)['#Action=PutManagedInsightRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutManagedInsightRules', '/#Action=PutManagedInsightRules', keyArgs] as const
}

export function getActionPutManagedInsightRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutManagedInsightRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutManagedInsightRulesQueryKey>
  >({
    queryKey: getActionPutManagedInsightRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutManagedInsightRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutManagedInsightRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutManagedInsightRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutManagedInsightRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionPutManagedInsightRulesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionPutManagedInsightRulesMutationKey() {
  return ['#Action=PutManagedInsightRules', '/#Action=PutManagedInsightRules', 'POST'] as const
}

export function getPostActionPutManagedInsightRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutManagedInsightRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutManagedInsightRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutManagedInsightRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutManagedInsightRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutManagedInsightRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutManagedInsightRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutManagedInsightRules']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutManagedInsightRules']['post']>[1]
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
    const mutationDefaults = getPostActionPutManagedInsightRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutMetricAlarmQueryKey(
  options: Parameters<(typeof client)['#Action=PutMetricAlarm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutMetricAlarm', '/#Action=PutMetricAlarm', keyArgs] as const
}

export function getActionPutMetricAlarmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutMetricAlarm']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutMetricAlarmQueryKey>
  >({
    queryKey: getActionPutMetricAlarmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutMetricAlarm'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutMetricAlarm<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutMetricAlarmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutMetricAlarm']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutMetricAlarmQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutMetricAlarmMutationKey() {
  return ['#Action=PutMetricAlarm', '/#Action=PutMetricAlarm', 'POST'] as const
}

export function getPostActionPutMetricAlarmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutMetricAlarm']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutMetricAlarm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutMetricAlarmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutMetricAlarm'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutMetricAlarm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricAlarm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutMetricAlarm']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutMetricAlarm']['post']>[1]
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
    const mutationDefaults = getPostActionPutMetricAlarmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutMetricDataQueryKey(
  options: Parameters<(typeof client)['#Action=PutMetricData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutMetricData', '/#Action=PutMetricData', keyArgs] as const
}

export function getActionPutMetricDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutMetricData']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutMetricDataQueryKey>
  >({
    queryKey: getActionPutMetricDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutMetricData'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutMetricData<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutMetricDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutMetricData']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutMetricDataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutMetricDataMutationKey() {
  return ['#Action=PutMetricData', '/#Action=PutMetricData', 'POST'] as const
}

export function getPostActionPutMetricDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutMetricData']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutMetricData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutMetricData'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutMetricData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricData']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutMetricData']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutMetricData']['post']>[1]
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
    const mutationDefaults = getPostActionPutMetricDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutMetricStreamQueryKey(
  options: Parameters<(typeof client)['#Action=PutMetricStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutMetricStream', '/#Action=PutMetricStream', keyArgs] as const
}

export function getActionPutMetricStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutMetricStream']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutMetricStreamQueryKey>
  >({
    queryKey: getActionPutMetricStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutMetricStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutMetricStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutMetricStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutMetricStream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutMetricStreamQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutMetricStreamMutationKey() {
  return ['#Action=PutMetricStream', '/#Action=PutMetricStream', 'POST'] as const
}

export function getPostActionPutMetricStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutMetricStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutMetricStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutMetricStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutMetricStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutMetricStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutMetricStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutMetricStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutMetricStream']['post']>[1]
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
    const mutationDefaults = getPostActionPutMetricStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionSetAlarmStateQueryKey(
  options: Parameters<(typeof client)['#Action=SetAlarmState']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetAlarmState', '/#Action=SetAlarmState', keyArgs] as const
}

export function getActionSetAlarmStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetAlarmState']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetAlarmStateQueryKey>
  >({
    queryKey: getActionSetAlarmStateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetAlarmState'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetAlarmState<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetAlarmStateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetAlarmState']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetAlarmStateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetAlarmStateMutationKey() {
  return ['#Action=SetAlarmState', '/#Action=SetAlarmState', 'POST'] as const
}

export function getPostActionSetAlarmStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetAlarmState']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetAlarmState']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetAlarmStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetAlarmState'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetAlarmState<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetAlarmState']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetAlarmState']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetAlarmState']['post']>[1]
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
    const mutationDefaults = getPostActionSetAlarmStateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionStartMetricStreamsQueryKey(
  options: Parameters<(typeof client)['#Action=StartMetricStreams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartMetricStreams', '/#Action=StartMetricStreams', keyArgs] as const
}

export function getActionStartMetricStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StartMetricStreams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStartMetricStreamsQueryKey>
  >({
    queryKey: getActionStartMetricStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StartMetricStreams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStartMetricStreams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStartMetricStreamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartMetricStreams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStartMetricStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionStartMetricStreamsMutationKey() {
  return ['#Action=StartMetricStreams', '/#Action=StartMetricStreams', 'POST'] as const
}

export function getPostActionStartMetricStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartMetricStreams']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartMetricStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartMetricStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartMetricStreams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionStartMetricStreams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMetricStreams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartMetricStreams']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartMetricStreams']['post']>[1]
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
    const mutationDefaults = getPostActionStartMetricStreamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionStopMetricStreamsQueryKey(
  options: Parameters<(typeof client)['#Action=StopMetricStreams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StopMetricStreams', '/#Action=StopMetricStreams', keyArgs] as const
}

export function getActionStopMetricStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StopMetricStreams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStopMetricStreamsQueryKey>
  >({
    queryKey: getActionStopMetricStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StopMetricStreams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStopMetricStreams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStopMetricStreamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopMetricStreams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStopMetricStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionStopMetricStreamsMutationKey() {
  return ['#Action=StopMetricStreams', '/#Action=StopMetricStreams', 'POST'] as const
}

export function getPostActionStopMetricStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StopMetricStreams']['post']>[0]
      options: Parameters<(typeof client)['#Action=StopMetricStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopMetricStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StopMetricStreams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionStopMetricStreams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopMetricStreams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StopMetricStreams']['post']>[0]
            options: Parameters<(typeof client)['#Action=StopMetricStreams']['post']>[1]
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
    const mutationDefaults = getPostActionStopMetricStreamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionTagResourceQueryKey(
  options: Parameters<(typeof client)['#Action=TagResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagResource', '/#Action=TagResource', keyArgs] as const
}

export function getActionTagResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagResourceQueryKey>
  >({
    queryKey: getActionTagResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionTagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionTagResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionTagResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionTagResourceMutationKey() {
  return ['#Action=TagResource', '/#Action=TagResource', 'POST'] as const
}

export function getPostActionTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=TagResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=TagResource']['post']>[1]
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
    const mutationDefaults = getPostActionTagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionUntagResourceQueryKey(
  options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagResource', '/#Action=UntagResource', keyArgs] as const
}

export function getActionUntagResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagResourceQueryKey>
  >({
    queryKey: getActionUntagResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUntagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUntagResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUntagResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionUntagResourceMutationKey() {
  return ['#Action=UntagResource', '/#Action=UntagResource', 'POST'] as const
}

export function getPostActionUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=UntagResource']['post']>[1]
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
    const mutationDefaults = getPostActionUntagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
