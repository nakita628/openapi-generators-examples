import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionAttachInstancesKey() {
  return ['#Action=AttachInstances'] as const
}

export function getActionAttachLoadBalancerTargetGroupsKey() {
  return ['#Action=AttachLoadBalancerTargetGroups'] as const
}

export function getActionAttachLoadBalancersKey() {
  return ['#Action=AttachLoadBalancers'] as const
}

export function getActionAttachTrafficSourcesKey() {
  return ['#Action=AttachTrafficSources'] as const
}

export function getActionBatchDeleteScheduledActionKey() {
  return ['#Action=BatchDeleteScheduledAction'] as const
}

export function getActionBatchPutScheduledUpdateGroupActionKey() {
  return ['#Action=BatchPutScheduledUpdateGroupAction'] as const
}

export function getActionCancelInstanceRefreshKey() {
  return ['#Action=CancelInstanceRefresh'] as const
}

export function getActionCompleteLifecycleActionKey() {
  return ['#Action=CompleteLifecycleAction'] as const
}

export function getActionCreateAutoScalingGroupKey() {
  return ['#Action=CreateAutoScalingGroup'] as const
}

export function getActionCreateLaunchConfigurationKey() {
  return ['#Action=CreateLaunchConfiguration'] as const
}

export function getActionCreateOrUpdateTagsKey() {
  return ['#Action=CreateOrUpdateTags'] as const
}

export function getActionDeleteAutoScalingGroupKey() {
  return ['#Action=DeleteAutoScalingGroup'] as const
}

export function getActionDeleteLaunchConfigurationKey() {
  return ['#Action=DeleteLaunchConfiguration'] as const
}

export function getActionDeleteLifecycleHookKey() {
  return ['#Action=DeleteLifecycleHook'] as const
}

export function getActionDeleteNotificationConfigurationKey() {
  return ['#Action=DeleteNotificationConfiguration'] as const
}

export function getActionDeletePolicyKey() {
  return ['#Action=DeletePolicy'] as const
}

export function getActionDeleteScheduledActionKey() {
  return ['#Action=DeleteScheduledAction'] as const
}

export function getActionDeleteTagsKey() {
  return ['#Action=DeleteTags'] as const
}

export function getActionDeleteWarmPoolKey() {
  return ['#Action=DeleteWarmPool'] as const
}

export function getActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits'] as const
}

export function getActionDescribeAdjustmentTypesKey() {
  return ['#Action=DescribeAdjustmentTypes'] as const
}

export function getActionDescribeAutoScalingGroupsKey() {
  return ['#Action=DescribeAutoScalingGroups'] as const
}

export function getActionDescribeAutoScalingInstancesKey() {
  return ['#Action=DescribeAutoScalingInstances'] as const
}

export function getActionDescribeAutoScalingNotificationTypesKey() {
  return ['#Action=DescribeAutoScalingNotificationTypes'] as const
}

export function getActionDescribeInstanceRefreshesKey() {
  return ['#Action=DescribeInstanceRefreshes'] as const
}

export function getActionDescribeLaunchConfigurationsKey() {
  return ['#Action=DescribeLaunchConfigurations'] as const
}

export function getActionDescribeLifecycleHookTypesKey() {
  return ['#Action=DescribeLifecycleHookTypes'] as const
}

export function getActionDescribeLifecycleHooksKey() {
  return ['#Action=DescribeLifecycleHooks'] as const
}

export function getActionDescribeLoadBalancerTargetGroupsKey() {
  return ['#Action=DescribeLoadBalancerTargetGroups'] as const
}

export function getActionDescribeLoadBalancersKey() {
  return ['#Action=DescribeLoadBalancers'] as const
}

export function getActionDescribeMetricCollectionTypesKey() {
  return ['#Action=DescribeMetricCollectionTypes'] as const
}

export function getActionDescribeNotificationConfigurationsKey() {
  return ['#Action=DescribeNotificationConfigurations'] as const
}

export function getActionDescribePoliciesKey() {
  return ['#Action=DescribePolicies'] as const
}

export function getActionDescribeScalingActivitiesKey() {
  return ['#Action=DescribeScalingActivities'] as const
}

export function getActionDescribeScalingProcessTypesKey() {
  return ['#Action=DescribeScalingProcessTypes'] as const
}

export function getActionDescribeScheduledActionsKey() {
  return ['#Action=DescribeScheduledActions'] as const
}

export function getActionDescribeTagsKey() {
  return ['#Action=DescribeTags'] as const
}

export function getActionDescribeTerminationPolicyTypesKey() {
  return ['#Action=DescribeTerminationPolicyTypes'] as const
}

export function getActionDescribeTrafficSourcesKey() {
  return ['#Action=DescribeTrafficSources'] as const
}

export function getActionDescribeWarmPoolKey() {
  return ['#Action=DescribeWarmPool'] as const
}

export function getActionDetachInstancesKey() {
  return ['#Action=DetachInstances'] as const
}

export function getActionDetachLoadBalancerTargetGroupsKey() {
  return ['#Action=DetachLoadBalancerTargetGroups'] as const
}

export function getActionDetachLoadBalancersKey() {
  return ['#Action=DetachLoadBalancers'] as const
}

export function getActionDetachTrafficSourcesKey() {
  return ['#Action=DetachTrafficSources'] as const
}

export function getActionDisableMetricsCollectionKey() {
  return ['#Action=DisableMetricsCollection'] as const
}

export function getActionEnableMetricsCollectionKey() {
  return ['#Action=EnableMetricsCollection'] as const
}

export function getActionEnterStandbyKey() {
  return ['#Action=EnterStandby'] as const
}

export function getActionExecutePolicyKey() {
  return ['#Action=ExecutePolicy'] as const
}

export function getActionExitStandbyKey() {
  return ['#Action=ExitStandby'] as const
}

export function getActionGetPredictiveScalingForecastKey() {
  return ['#Action=GetPredictiveScalingForecast'] as const
}

export function getActionPutLifecycleHookKey() {
  return ['#Action=PutLifecycleHook'] as const
}

export function getActionPutNotificationConfigurationKey() {
  return ['#Action=PutNotificationConfiguration'] as const
}

export function getActionPutScalingPolicyKey() {
  return ['#Action=PutScalingPolicy'] as const
}

export function getActionPutScheduledUpdateGroupActionKey() {
  return ['#Action=PutScheduledUpdateGroupAction'] as const
}

export function getActionPutWarmPoolKey() {
  return ['#Action=PutWarmPool'] as const
}

export function getActionRecordLifecycleActionHeartbeatKey() {
  return ['#Action=RecordLifecycleActionHeartbeat'] as const
}

export function getActionResumeProcessesKey() {
  return ['#Action=ResumeProcesses'] as const
}

export function getActionRollbackInstanceRefreshKey() {
  return ['#Action=RollbackInstanceRefresh'] as const
}

export function getActionSetDesiredCapacityKey() {
  return ['#Action=SetDesiredCapacity'] as const
}

export function getActionSetInstanceHealthKey() {
  return ['#Action=SetInstanceHealth'] as const
}

export function getActionSetInstanceProtectionKey() {
  return ['#Action=SetInstanceProtection'] as const
}

export function getActionStartInstanceRefreshKey() {
  return ['#Action=StartInstanceRefresh'] as const
}

export function getActionSuspendProcessesKey() {
  return ['#Action=SuspendProcesses'] as const
}

export function getActionTerminateInstanceInAutoScalingGroupKey() {
  return ['#Action=TerminateInstanceInAutoScalingGroup'] as const
}

export function getActionUpdateAutoScalingGroupKey() {
  return ['#Action=UpdateAutoScalingGroup'] as const
}

export function getActionAttachInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=AttachInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachInstances', '/#Action=AttachInstances', keyArgs] as const
}

export function getActionAttachInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachInstancesQueryKey>
  >({
    queryKey: getActionAttachInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAttachInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAttachInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAttachInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionAttachInstancesMutationKey() {
  return ['#Action=AttachInstances', '/#Action=AttachInstances', 'POST'] as const
}

export function getPostActionAttachInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionAttachInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AttachInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=AttachInstances']['post']>[1]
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
    const mutationDefaults = getPostActionAttachInstancesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionAttachLoadBalancerTargetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AttachLoadBalancerTargetGroups',
    '/#Action=AttachLoadBalancerTargetGroups',
    keyArgs,
  ] as const
}

export function getActionAttachLoadBalancerTargetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachLoadBalancerTargetGroupsQueryKey>
  >({
    queryKey: getActionAttachLoadBalancerTargetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachLoadBalancerTargetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAttachLoadBalancerTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAttachLoadBalancerTargetGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionAttachLoadBalancerTargetGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionAttachLoadBalancerTargetGroupsMutationKey() {
  return [
    '#Action=AttachLoadBalancerTargetGroups',
    '/#Action=AttachLoadBalancerTargetGroups',
    'POST',
  ] as const
}

export function getPostActionAttachLoadBalancerTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachLoadBalancerTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachLoadBalancerTargetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionAttachLoadBalancerTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=AttachLoadBalancerTargetGroups']['post']
            >[1]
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
    const mutationDefaults = getPostActionAttachLoadBalancerTargetGroupsMutationOptions<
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

export function getActionAttachLoadBalancersQueryKey(
  options: Parameters<(typeof client)['#Action=AttachLoadBalancers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachLoadBalancers', '/#Action=AttachLoadBalancers', keyArgs] as const
}

export function getActionAttachLoadBalancersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachLoadBalancers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachLoadBalancersQueryKey>
  >({
    queryKey: getActionAttachLoadBalancersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachLoadBalancers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAttachLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAttachLoadBalancersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachLoadBalancers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAttachLoadBalancersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionAttachLoadBalancersMutationKey() {
  return ['#Action=AttachLoadBalancers', '/#Action=AttachLoadBalancers', 'POST'] as const
}

export function getPostActionAttachLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachLoadBalancers']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachLoadBalancers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachLoadBalancers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionAttachLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AttachLoadBalancers']['post']>[0]
            options: Parameters<(typeof client)['#Action=AttachLoadBalancers']['post']>[1]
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
    const mutationDefaults = getPostActionAttachLoadBalancersMutationOptions<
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

export function getActionAttachTrafficSourcesQueryKey(
  options: Parameters<(typeof client)['#Action=AttachTrafficSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AttachTrafficSources', '/#Action=AttachTrafficSources', keyArgs] as const
}

export function getActionAttachTrafficSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachTrafficSources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachTrafficSourcesQueryKey>
  >({
    queryKey: getActionAttachTrafficSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachTrafficSources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAttachTrafficSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAttachTrafficSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachTrafficSources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAttachTrafficSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionAttachTrafficSourcesMutationKey() {
  return ['#Action=AttachTrafficSources', '/#Action=AttachTrafficSources', 'POST'] as const
}

export function getPostActionAttachTrafficSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachTrafficSources']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachTrafficSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachTrafficSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachTrafficSources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionAttachTrafficSources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AttachTrafficSources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AttachTrafficSources']['post']>[0]
            options: Parameters<(typeof client)['#Action=AttachTrafficSources']['post']>[1]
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
    const mutationDefaults = getPostActionAttachTrafficSourcesMutationOptions<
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

export function getActionBatchDeleteScheduledActionQueryKey(
  options: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchDeleteScheduledAction',
    '/#Action=BatchDeleteScheduledAction',
    keyArgs,
  ] as const
}

export function getActionBatchDeleteScheduledActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchDeleteScheduledActionQueryKey>
  >({
    queryKey: getActionBatchDeleteScheduledActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchDeleteScheduledAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionBatchDeleteScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionBatchDeleteScheduledActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionBatchDeleteScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionBatchDeleteScheduledActionMutationKey() {
  return [
    '#Action=BatchDeleteScheduledAction',
    '/#Action=BatchDeleteScheduledAction',
    'POST',
  ] as const
}

export function getPostActionBatchDeleteScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchDeleteScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchDeleteScheduledAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionBatchDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchDeleteScheduledAction']['post']>[1]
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
    const mutationDefaults = getPostActionBatchDeleteScheduledActionMutationOptions<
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

export function getActionBatchPutScheduledUpdateGroupActionQueryKey(
  options: Parameters<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchPutScheduledUpdateGroupAction',
    '/#Action=BatchPutScheduledUpdateGroupAction',
    keyArgs,
  ] as const
}

export function getActionBatchPutScheduledUpdateGroupActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchPutScheduledUpdateGroupActionQueryKey>
  >({
    queryKey: getActionBatchPutScheduledUpdateGroupActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchPutScheduledUpdateGroupAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionBatchPutScheduledUpdateGroupAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionBatchPutScheduledUpdateGroupActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionBatchPutScheduledUpdateGroupActionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionBatchPutScheduledUpdateGroupActionMutationKey() {
  return [
    '#Action=BatchPutScheduledUpdateGroupAction',
    '/#Action=BatchPutScheduledUpdateGroupAction',
    'POST',
  ] as const
}

export function getPostActionBatchPutScheduledUpdateGroupActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchPutScheduledUpdateGroupActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchPutScheduledUpdateGroupAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionBatchPutScheduledUpdateGroupAction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=BatchPutScheduledUpdateGroupAction']['post']
            >[1]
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
    const mutationDefaults = getPostActionBatchPutScheduledUpdateGroupActionMutationOptions<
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

export function getActionCancelInstanceRefreshQueryKey(
  options: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelInstanceRefresh', '/#Action=CancelInstanceRefresh', keyArgs] as const
}

export function getActionCancelInstanceRefreshQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCancelInstanceRefreshQueryKey>
  >({
    queryKey: getActionCancelInstanceRefreshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CancelInstanceRefresh'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCancelInstanceRefresh<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCancelInstanceRefreshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCancelInstanceRefreshQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCancelInstanceRefreshMutationKey() {
  return ['#Action=CancelInstanceRefresh', '/#Action=CancelInstanceRefresh', 'POST'] as const
}

export function getPostActionCancelInstanceRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCancelInstanceRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CancelInstanceRefresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCancelInstanceRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelInstanceRefresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelInstanceRefresh']['post']>[1]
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
    const mutationDefaults = getPostActionCancelInstanceRefreshMutationOptions<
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

export function getActionCompleteLifecycleActionQueryKey(
  options: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CompleteLifecycleAction', '/#Action=CompleteLifecycleAction', keyArgs] as const
}

export function getActionCompleteLifecycleActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCompleteLifecycleActionQueryKey>
  >({
    queryKey: getActionCompleteLifecycleActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CompleteLifecycleAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCompleteLifecycleAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCompleteLifecycleActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCompleteLifecycleActionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCompleteLifecycleActionMutationKey() {
  return ['#Action=CompleteLifecycleAction', '/#Action=CompleteLifecycleAction', 'POST'] as const
}

export function getPostActionCompleteLifecycleActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCompleteLifecycleActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CompleteLifecycleAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCompleteLifecycleAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CompleteLifecycleAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=CompleteLifecycleAction']['post']>[1]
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
    const mutationDefaults = getPostActionCompleteLifecycleActionMutationOptions<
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

export function getActionCreateAutoScalingGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateAutoScalingGroup', '/#Action=CreateAutoScalingGroup', keyArgs] as const
}

export function getActionCreateAutoScalingGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateAutoScalingGroupQueryKey>
  >({
    queryKey: getActionCreateAutoScalingGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateAutoScalingGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateAutoScalingGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateAutoScalingGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateAutoScalingGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateAutoScalingGroupMutationKey() {
  return ['#Action=CreateAutoScalingGroup', '/#Action=CreateAutoScalingGroup', 'POST'] as const
}

export function getPostActionCreateAutoScalingGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateAutoScalingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateAutoScalingGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateAutoScalingGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateAutoScalingGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateAutoScalingGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateAutoScalingGroupMutationOptions<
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

export function getActionCreateLaunchConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateLaunchConfiguration',
    '/#Action=CreateLaunchConfiguration',
    keyArgs,
  ] as const
}

export function getActionCreateLaunchConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLaunchConfigurationQueryKey>
  >({
    queryKey: getActionCreateLaunchConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLaunchConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateLaunchConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateLaunchConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateLaunchConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateLaunchConfigurationMutationKey() {
  return [
    '#Action=CreateLaunchConfiguration',
    '/#Action=CreateLaunchConfiguration',
    'POST',
  ] as const
}

export function getPostActionCreateLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLaunchConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateLaunchConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateLaunchConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateLaunchConfiguration']['post']>[1]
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
    const mutationDefaults = getPostActionCreateLaunchConfigurationMutationOptions<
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

export function getActionCreateOrUpdateTagsQueryKey(
  options: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateOrUpdateTags', '/#Action=CreateOrUpdateTags', keyArgs] as const
}

export function getActionCreateOrUpdateTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateOrUpdateTagsQueryKey>
  >({
    queryKey: getActionCreateOrUpdateTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateOrUpdateTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateOrUpdateTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateOrUpdateTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateOrUpdateTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateOrUpdateTagsMutationKey() {
  return ['#Action=CreateOrUpdateTags', '/#Action=CreateOrUpdateTags', 'POST'] as const
}

export function getPostActionCreateOrUpdateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateOrUpdateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateOrUpdateTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateOrUpdateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOrUpdateTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateOrUpdateTags']['post']>[1]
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
    const mutationDefaults = getPostActionCreateOrUpdateTagsMutationOptions<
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

export function getActionDeleteAutoScalingGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAutoScalingGroup', '/#Action=DeleteAutoScalingGroup', keyArgs] as const
}

export function getActionDeleteAutoScalingGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAutoScalingGroupQueryKey>
  >({
    queryKey: getActionDeleteAutoScalingGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAutoScalingGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteAutoScalingGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteAutoScalingGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteAutoScalingGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteAutoScalingGroupMutationKey() {
  return ['#Action=DeleteAutoScalingGroup', '/#Action=DeleteAutoScalingGroup', 'POST'] as const
}

export function getPostActionDeleteAutoScalingGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAutoScalingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAutoScalingGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteAutoScalingGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteAutoScalingGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteAutoScalingGroupMutationOptions<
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

export function getActionDeleteLaunchConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteLaunchConfiguration',
    '/#Action=DeleteLaunchConfiguration',
    keyArgs,
  ] as const
}

export function getActionDeleteLaunchConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLaunchConfigurationQueryKey>
  >({
    queryKey: getActionDeleteLaunchConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLaunchConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteLaunchConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteLaunchConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteLaunchConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteLaunchConfigurationMutationKey() {
  return [
    '#Action=DeleteLaunchConfiguration',
    '/#Action=DeleteLaunchConfiguration',
    'POST',
  ] as const
}

export function getPostActionDeleteLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLaunchConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteLaunchConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteLaunchConfiguration']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteLaunchConfigurationMutationOptions<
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

export function getActionDeleteLifecycleHookQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLifecycleHook', '/#Action=DeleteLifecycleHook', keyArgs] as const
}

export function getActionDeleteLifecycleHookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLifecycleHookQueryKey>
  >({
    queryKey: getActionDeleteLifecycleHookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLifecycleHook'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteLifecycleHook<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteLifecycleHookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteLifecycleHookQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteLifecycleHookMutationKey() {
  return ['#Action=DeleteLifecycleHook', '/#Action=DeleteLifecycleHook', 'POST'] as const
}

export function getPostActionDeleteLifecycleHookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLifecycleHookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLifecycleHook'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteLifecycleHook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteLifecycleHook']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteLifecycleHook']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteLifecycleHookMutationOptions<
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

export function getActionDeleteNotificationConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteNotificationConfiguration',
    '/#Action=DeleteNotificationConfiguration',
    keyArgs,
  ] as const
}

export function getActionDeleteNotificationConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteNotificationConfigurationQueryKey>
  >({
    queryKey: getActionDeleteNotificationConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteNotificationConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteNotificationConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteNotificationConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteNotificationConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteNotificationConfigurationMutationKey() {
  return [
    '#Action=DeleteNotificationConfiguration',
    '/#Action=DeleteNotificationConfiguration',
    'POST',
  ] as const
}

export function getPostActionDeleteNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteNotificationConfiguration'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteNotificationConfiguration']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DeleteNotificationConfiguration']['post']
            >[1]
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
    const mutationDefaults = getPostActionDeleteNotificationConfigurationMutationOptions<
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

export function getActionDeletePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePolicy', '/#Action=DeletePolicy', keyArgs] as const
}

export function getActionDeletePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePolicyQueryKey>
  >({
    queryKey: getActionDeletePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeletePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeletePolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeletePolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeletePolicyMutationKey() {
  return ['#Action=DeletePolicy', '/#Action=DeletePolicy', 'POST'] as const
}

export function getPostActionDeletePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeletePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeletePolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeletePolicy']['post']>[1]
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
    const mutationDefaults = getPostActionDeletePolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteScheduledActionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', keyArgs] as const
}

export function getActionDeleteScheduledActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteScheduledActionQueryKey>
  >({
    queryKey: getActionDeleteScheduledActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteScheduledAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteScheduledActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteScheduledActionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteScheduledActionMutationKey() {
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', 'POST'] as const
}

export function getPostActionDeleteScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteScheduledAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteScheduledActionMutationOptions<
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

export function getActionDeleteTagsQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTags', '/#Action=DeleteTags', keyArgs] as const
}

export function getActionDeleteTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteTagsQueryKey>
  >({
    queryKey: getActionDeleteTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteTagsMutationKey() {
  return ['#Action=DeleteTags', '/#Action=DeleteTags', 'POST'] as const
}

export function getPostActionDeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteWarmPoolQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteWarmPool']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteWarmPool', '/#Action=DeleteWarmPool', keyArgs] as const
}

export function getActionDeleteWarmPoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteWarmPool']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteWarmPoolQueryKey>
  >({
    queryKey: getActionDeleteWarmPoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteWarmPool'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteWarmPool<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteWarmPoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteWarmPool']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteWarmPoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteWarmPoolMutationKey() {
  return ['#Action=DeleteWarmPool', '/#Action=DeleteWarmPool', 'POST'] as const
}

export function getPostActionDeleteWarmPoolMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteWarmPool']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteWarmPool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteWarmPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteWarmPool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteWarmPool<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteWarmPool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteWarmPool']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteWarmPool']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteWarmPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeAccountLimitsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', keyArgs] as const
}

export function getActionDescribeAccountLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
  >({
    queryKey: getActionDescribeAccountLimitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAccountLimits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeAccountLimitsMutationKey() {
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', 'POST'] as const
}

export function getPostActionDescribeAccountLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAccountLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAccountLimits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAccountLimitsMutationOptions<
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

export function getActionDescribeAdjustmentTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAdjustmentTypes', '/#Action=DescribeAdjustmentTypes', keyArgs] as const
}

export function getActionDescribeAdjustmentTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAdjustmentTypesQueryKey>
  >({
    queryKey: getActionDescribeAdjustmentTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAdjustmentTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAdjustmentTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAdjustmentTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAdjustmentTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAdjustmentTypesMutationKey() {
  return ['#Action=DescribeAdjustmentTypes', '/#Action=DescribeAdjustmentTypes', 'POST'] as const
}

export function getPostActionDescribeAdjustmentTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAdjustmentTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAdjustmentTypes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAdjustmentTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAdjustmentTypes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAdjustmentTypesMutationOptions<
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

export function getActionDescribeAutoScalingGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAutoScalingGroups',
    '/#Action=DescribeAutoScalingGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeAutoScalingGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAutoScalingGroupsQueryKey>
  >({
    queryKey: getActionDescribeAutoScalingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAutoScalingGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAutoScalingGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAutoScalingGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAutoScalingGroupsMutationKey() {
  return [
    '#Action=DescribeAutoScalingGroups',
    '/#Action=DescribeAutoScalingGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeAutoScalingGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAutoScalingGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAutoScalingGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAutoScalingGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAutoScalingGroupsMutationOptions<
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

export function getActionDescribeAutoScalingInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAutoScalingInstances',
    '/#Action=DescribeAutoScalingInstances',
    keyArgs,
  ] as const
}

export function getActionDescribeAutoScalingInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAutoScalingInstancesQueryKey>
  >({
    queryKey: getActionDescribeAutoScalingInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAutoScalingInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAutoScalingInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAutoScalingInstancesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAutoScalingInstancesMutationKey() {
  return [
    '#Action=DescribeAutoScalingInstances',
    '/#Action=DescribeAutoScalingInstances',
    'POST',
  ] as const
}

export function getPostActionDescribeAutoScalingInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAutoScalingInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAutoScalingInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAutoScalingInstances']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeAutoScalingInstancesMutationOptions<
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

export function getActionDescribeAutoScalingNotificationTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAutoScalingNotificationTypes',
    '/#Action=DescribeAutoScalingNotificationTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeAutoScalingNotificationTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAutoScalingNotificationTypesQueryKey>
  >({
    queryKey: getActionDescribeAutoScalingNotificationTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingNotificationTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeAutoScalingNotificationTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeAutoScalingNotificationTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAutoScalingNotificationTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeAutoScalingNotificationTypesMutationKey() {
  return [
    '#Action=DescribeAutoScalingNotificationTypes',
    '/#Action=DescribeAutoScalingNotificationTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeAutoScalingNotificationTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAutoScalingNotificationTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAutoScalingNotificationTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeAutoScalingNotificationTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeAutoScalingNotificationTypes']['post']
            >[1]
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
    const mutationDefaults = getPostActionDescribeAutoScalingNotificationTypesMutationOptions<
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

export function getActionDescribeInstanceRefreshesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeInstanceRefreshes',
    '/#Action=DescribeInstanceRefreshes',
    keyArgs,
  ] as const
}

export function getActionDescribeInstanceRefreshesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeInstanceRefreshesQueryKey>
  >({
    queryKey: getActionDescribeInstanceRefreshesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeInstanceRefreshes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeInstanceRefreshes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeInstanceRefreshesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeInstanceRefreshesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeInstanceRefreshesMutationKey() {
  return [
    '#Action=DescribeInstanceRefreshes',
    '/#Action=DescribeInstanceRefreshes',
    'POST',
  ] as const
}

export function getPostActionDescribeInstanceRefreshesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeInstanceRefreshesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeInstanceRefreshes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeInstanceRefreshes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeInstanceRefreshes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeInstanceRefreshesMutationOptions<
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

export function getActionDescribeLaunchConfigurationsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLaunchConfigurations',
    '/#Action=DescribeLaunchConfigurations',
    keyArgs,
  ] as const
}

export function getActionDescribeLaunchConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLaunchConfigurationsQueryKey>
  >({
    queryKey: getActionDescribeLaunchConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLaunchConfigurations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeLaunchConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeLaunchConfigurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLaunchConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeLaunchConfigurationsMutationKey() {
  return [
    '#Action=DescribeLaunchConfigurations',
    '/#Action=DescribeLaunchConfigurations',
    'POST',
  ] as const
}

export function getPostActionDescribeLaunchConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLaunchConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLaunchConfigurations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeLaunchConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLaunchConfigurations']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeLaunchConfigurationsMutationOptions<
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

export function getActionDescribeLifecycleHookTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLifecycleHookTypes',
    '/#Action=DescribeLifecycleHookTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeLifecycleHookTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLifecycleHookTypesQueryKey>
  >({
    queryKey: getActionDescribeLifecycleHookTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLifecycleHookTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeLifecycleHookTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeLifecycleHookTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLifecycleHookTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeLifecycleHookTypesMutationKey() {
  return [
    '#Action=DescribeLifecycleHookTypes',
    '/#Action=DescribeLifecycleHookTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeLifecycleHookTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLifecycleHookTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLifecycleHookTypes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeLifecycleHookTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLifecycleHookTypes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeLifecycleHookTypesMutationOptions<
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

export function getActionDescribeLifecycleHooksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLifecycleHooks', '/#Action=DescribeLifecycleHooks', keyArgs] as const
}

export function getActionDescribeLifecycleHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLifecycleHooksQueryKey>
  >({
    queryKey: getActionDescribeLifecycleHooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLifecycleHooks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeLifecycleHooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeLifecycleHooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLifecycleHooksQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeLifecycleHooksMutationKey() {
  return ['#Action=DescribeLifecycleHooks', '/#Action=DescribeLifecycleHooks', 'POST'] as const
}

export function getPostActionDescribeLifecycleHooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLifecycleHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLifecycleHooks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeLifecycleHooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLifecycleHooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLifecycleHooks']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeLifecycleHooksMutationOptions<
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

export function getActionDescribeLoadBalancerTargetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerTargetGroups',
    '/#Action=DescribeLoadBalancerTargetGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeLoadBalancerTargetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancerTargetGroupsQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancerTargetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerTargetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeLoadBalancerTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeLoadBalancerTargetGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLoadBalancerTargetGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeLoadBalancerTargetGroupsMutationKey() {
  return [
    '#Action=DescribeLoadBalancerTargetGroups',
    '/#Action=DescribeLoadBalancerTargetGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeLoadBalancerTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancerTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerTargetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeLoadBalancerTargetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeLoadBalancerTargetGroups']['post']
            >[1]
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
    const mutationDefaults = getPostActionDescribeLoadBalancerTargetGroupsMutationOptions<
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

export function getActionDescribeLoadBalancersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', keyArgs] as const
}

export function getActionDescribeLoadBalancersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancersQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeLoadBalancersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeLoadBalancersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeLoadBalancersMutationKey() {
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', 'POST'] as const
}

export function getPostActionDescribeLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeLoadBalancersMutationOptions<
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

export function getActionDescribeMetricCollectionTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeMetricCollectionTypes',
    '/#Action=DescribeMetricCollectionTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeMetricCollectionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeMetricCollectionTypesQueryKey>
  >({
    queryKey: getActionDescribeMetricCollectionTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeMetricCollectionTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeMetricCollectionTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeMetricCollectionTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeMetricCollectionTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeMetricCollectionTypesMutationKey() {
  return [
    '#Action=DescribeMetricCollectionTypes',
    '/#Action=DescribeMetricCollectionTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeMetricCollectionTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeMetricCollectionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeMetricCollectionTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeMetricCollectionTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeMetricCollectionTypes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeMetricCollectionTypesMutationOptions<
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

export function getActionDescribeNotificationConfigurationsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeNotificationConfigurations',
    '/#Action=DescribeNotificationConfigurations',
    keyArgs,
  ] as const
}

export function getActionDescribeNotificationConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeNotificationConfigurationsQueryKey>
  >({
    queryKey: getActionDescribeNotificationConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeNotificationConfigurations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeNotificationConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeNotificationConfigurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeNotificationConfigurations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeNotificationConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeNotificationConfigurationsMutationKey() {
  return [
    '#Action=DescribeNotificationConfigurations',
    '/#Action=DescribeNotificationConfigurations',
    'POST',
  ] as const
}

export function getPostActionDescribeNotificationConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeNotificationConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeNotificationConfigurations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeNotificationConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeNotificationConfigurations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeNotificationConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeNotificationConfigurations']['post']
            >[1]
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
    const mutationDefaults = getPostActionDescribeNotificationConfigurationsMutationOptions<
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

export function getActionDescribePoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribePolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribePolicies', '/#Action=DescribePolicies', keyArgs] as const
}

export function getActionDescribePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribePolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribePoliciesQueryKey>
  >({
    queryKey: getActionDescribePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribePolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribePoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePolicies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribePoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribePoliciesMutationKey() {
  return ['#Action=DescribePolicies', '/#Action=DescribePolicies', 'POST'] as const
}

export function getPostActionDescribePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribePolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribePolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribePolicies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribePolicies']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribePolicies']['post']>[1]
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
    const mutationDefaults = getPostActionDescribePoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeScalingActivitiesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeScalingActivities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeScalingActivities',
    '/#Action=DescribeScalingActivities',
    keyArgs,
  ] as const
}

export function getActionDescribeScalingActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeScalingActivities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeScalingActivitiesQueryKey>
  >({
    queryKey: getActionDescribeScalingActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeScalingActivities'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeScalingActivities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeScalingActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScalingActivities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeScalingActivitiesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeScalingActivitiesMutationKey() {
  return [
    '#Action=DescribeScalingActivities',
    '/#Action=DescribeScalingActivities',
    'POST',
  ] as const
}

export function getPostActionDescribeScalingActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeScalingActivities']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScalingActivities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeScalingActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeScalingActivities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeScalingActivities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScalingActivities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeScalingActivities']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeScalingActivities']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeScalingActivitiesMutationOptions<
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

export function getActionDescribeScalingProcessTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeScalingProcessTypes',
    '/#Action=DescribeScalingProcessTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeScalingProcessTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeScalingProcessTypesQueryKey>
  >({
    queryKey: getActionDescribeScalingProcessTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeScalingProcessTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeScalingProcessTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeScalingProcessTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeScalingProcessTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeScalingProcessTypesMutationKey() {
  return [
    '#Action=DescribeScalingProcessTypes',
    '/#Action=DescribeScalingProcessTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeScalingProcessTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeScalingProcessTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeScalingProcessTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeScalingProcessTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeScalingProcessTypes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeScalingProcessTypesMutationOptions<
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

export function getActionDescribeScheduledActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', keyArgs] as const
}

export function getActionDescribeScheduledActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeScheduledActionsQueryKey>
  >({
    queryKey: getActionDescribeScheduledActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeScheduledActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeScheduledActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeScheduledActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeScheduledActionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeScheduledActionsMutationKey() {
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', 'POST'] as const
}

export function getPostActionDescribeScheduledActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeScheduledActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeScheduledActions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeScheduledActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeScheduledActionsMutationOptions<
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

export function getActionDescribeTagsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTags', '/#Action=DescribeTags', keyArgs] as const
}

export function getActionDescribeTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTagsQueryKey>
  >({
    queryKey: getActionDescribeTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeTagsMutationKey() {
  return ['#Action=DescribeTags', '/#Action=DescribeTags', 'POST'] as const
}

export function getPostActionDescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeTerminationPolicyTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeTerminationPolicyTypes',
    '/#Action=DescribeTerminationPolicyTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeTerminationPolicyTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTerminationPolicyTypesQueryKey>
  >({
    queryKey: getActionDescribeTerminationPolicyTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTerminationPolicyTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeTerminationPolicyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeTerminationPolicyTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeTerminationPolicyTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeTerminationPolicyTypesMutationKey() {
  return [
    '#Action=DescribeTerminationPolicyTypes',
    '/#Action=DescribeTerminationPolicyTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeTerminationPolicyTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTerminationPolicyTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTerminationPolicyTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeTerminationPolicyTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['#Action=DescribeTerminationPolicyTypes']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeTerminationPolicyTypes']['post']
            >[1]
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
    const mutationDefaults = getPostActionDescribeTerminationPolicyTypesMutationOptions<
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

export function getActionDescribeTrafficSourcesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTrafficSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTrafficSources', '/#Action=DescribeTrafficSources', keyArgs] as const
}

export function getActionDescribeTrafficSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTrafficSources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTrafficSourcesQueryKey>
  >({
    queryKey: getActionDescribeTrafficSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTrafficSources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeTrafficSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeTrafficSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTrafficSources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeTrafficSourcesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeTrafficSourcesMutationKey() {
  return ['#Action=DescribeTrafficSources', '/#Action=DescribeTrafficSources', 'POST'] as const
}

export function getPostActionDescribeTrafficSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTrafficSources']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTrafficSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTrafficSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTrafficSources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeTrafficSources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTrafficSources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeTrafficSources']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTrafficSources']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeTrafficSourcesMutationOptions<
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

export function getActionDescribeWarmPoolQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeWarmPool']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeWarmPool', '/#Action=DescribeWarmPool', keyArgs] as const
}

export function getActionDescribeWarmPoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeWarmPool']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeWarmPoolQueryKey>
  >({
    queryKey: getActionDescribeWarmPoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeWarmPool'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeWarmPool<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeWarmPoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeWarmPool']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeWarmPoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeWarmPoolMutationKey() {
  return ['#Action=DescribeWarmPool', '/#Action=DescribeWarmPool', 'POST'] as const
}

export function getPostActionDescribeWarmPoolMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeWarmPool']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeWarmPool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeWarmPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeWarmPool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeWarmPool<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeWarmPool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeWarmPool']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeWarmPool']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeWarmPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDetachInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=DetachInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachInstances', '/#Action=DetachInstances', keyArgs] as const
}

export function getActionDetachInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachInstancesQueryKey>
  >({
    queryKey: getActionDetachInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetachInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetachInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDetachInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDetachInstancesMutationKey() {
  return ['#Action=DetachInstances', '/#Action=DetachInstances', 'POST'] as const
}

export function getPostActionDetachInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetachInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetachInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetachInstances']['post']>[1]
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
    const mutationDefaults = getPostActionDetachInstancesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDetachLoadBalancerTargetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DetachLoadBalancerTargetGroups',
    '/#Action=DetachLoadBalancerTargetGroups',
    keyArgs,
  ] as const
}

export function getActionDetachLoadBalancerTargetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachLoadBalancerTargetGroupsQueryKey>
  >({
    queryKey: getActionDetachLoadBalancerTargetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachLoadBalancerTargetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetachLoadBalancerTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetachLoadBalancerTargetGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDetachLoadBalancerTargetGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDetachLoadBalancerTargetGroupsMutationKey() {
  return [
    '#Action=DetachLoadBalancerTargetGroups',
    '/#Action=DetachLoadBalancerTargetGroups',
    'POST',
  ] as const
}

export function getPostActionDetachLoadBalancerTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachLoadBalancerTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachLoadBalancerTargetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetachLoadBalancerTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DetachLoadBalancerTargetGroups']['post']
            >[1]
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
    const mutationDefaults = getPostActionDetachLoadBalancerTargetGroupsMutationOptions<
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

export function getActionDetachLoadBalancersQueryKey(
  options: Parameters<(typeof client)['#Action=DetachLoadBalancers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachLoadBalancers', '/#Action=DetachLoadBalancers', keyArgs] as const
}

export function getActionDetachLoadBalancersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachLoadBalancers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachLoadBalancersQueryKey>
  >({
    queryKey: getActionDetachLoadBalancersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachLoadBalancers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetachLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetachLoadBalancersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachLoadBalancers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDetachLoadBalancersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDetachLoadBalancersMutationKey() {
  return ['#Action=DetachLoadBalancers', '/#Action=DetachLoadBalancers', 'POST'] as const
}

export function getPostActionDetachLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachLoadBalancers']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachLoadBalancers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachLoadBalancers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetachLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetachLoadBalancers']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetachLoadBalancers']['post']>[1]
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
    const mutationDefaults = getPostActionDetachLoadBalancersMutationOptions<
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

export function getActionDetachTrafficSourcesQueryKey(
  options: Parameters<(typeof client)['#Action=DetachTrafficSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetachTrafficSources', '/#Action=DetachTrafficSources', keyArgs] as const
}

export function getActionDetachTrafficSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachTrafficSources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachTrafficSourcesQueryKey>
  >({
    queryKey: getActionDetachTrafficSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachTrafficSources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetachTrafficSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetachTrafficSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachTrafficSources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDetachTrafficSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDetachTrafficSourcesMutationKey() {
  return ['#Action=DetachTrafficSources', '/#Action=DetachTrafficSources', 'POST'] as const
}

export function getPostActionDetachTrafficSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachTrafficSources']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachTrafficSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachTrafficSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachTrafficSources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetachTrafficSources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetachTrafficSources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetachTrafficSources']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetachTrafficSources']['post']>[1]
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
    const mutationDefaults = getPostActionDetachTrafficSourcesMutationOptions<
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

export function getActionDisableMetricsCollectionQueryKey(
  options: Parameters<(typeof client)['#Action=DisableMetricsCollection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableMetricsCollection', '/#Action=DisableMetricsCollection', keyArgs] as const
}

export function getActionDisableMetricsCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisableMetricsCollection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableMetricsCollectionQueryKey>
  >({
    queryKey: getActionDisableMetricsCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableMetricsCollection'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDisableMetricsCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDisableMetricsCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableMetricsCollection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDisableMetricsCollectionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDisableMetricsCollectionMutationKey() {
  return ['#Action=DisableMetricsCollection', '/#Action=DisableMetricsCollection', 'POST'] as const
}

export function getPostActionDisableMetricsCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisableMetricsCollection']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableMetricsCollection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableMetricsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableMetricsCollection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDisableMetricsCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DisableMetricsCollection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DisableMetricsCollection']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisableMetricsCollection']['post']>[1]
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
    const mutationDefaults = getPostActionDisableMetricsCollectionMutationOptions<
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

export function getActionEnableMetricsCollectionQueryKey(
  options: Parameters<(typeof client)['#Action=EnableMetricsCollection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableMetricsCollection', '/#Action=EnableMetricsCollection', keyArgs] as const
}

export function getActionEnableMetricsCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableMetricsCollection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableMetricsCollectionQueryKey>
  >({
    queryKey: getActionEnableMetricsCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableMetricsCollection'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionEnableMetricsCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionEnableMetricsCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableMetricsCollection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionEnableMetricsCollectionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionEnableMetricsCollectionMutationKey() {
  return ['#Action=EnableMetricsCollection', '/#Action=EnableMetricsCollection', 'POST'] as const
}

export function getPostActionEnableMetricsCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableMetricsCollection']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableMetricsCollection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableMetricsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableMetricsCollection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionEnableMetricsCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnableMetricsCollection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=EnableMetricsCollection']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnableMetricsCollection']['post']>[1]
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
    const mutationDefaults = getPostActionEnableMetricsCollectionMutationOptions<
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

export function getActionEnterStandbyQueryKey(
  options: Parameters<(typeof client)['#Action=EnterStandby']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnterStandby', '/#Action=EnterStandby', keyArgs] as const
}

export function getActionEnterStandbyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnterStandby']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnterStandbyQueryKey>
  >({
    queryKey: getActionEnterStandbyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnterStandby'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionEnterStandby<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionEnterStandbyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnterStandby']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionEnterStandbyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionEnterStandbyMutationKey() {
  return ['#Action=EnterStandby', '/#Action=EnterStandby', 'POST'] as const
}

export function getPostActionEnterStandbyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnterStandby']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnterStandby']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnterStandbyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnterStandby'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionEnterStandby<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EnterStandby']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=EnterStandby']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnterStandby']['post']>[1]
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
    const mutationDefaults = getPostActionEnterStandbyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionExecutePolicyQueryKey(
  options: Parameters<(typeof client)['#Action=ExecutePolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ExecutePolicy', '/#Action=ExecutePolicy', keyArgs] as const
}

export function getActionExecutePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ExecutePolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionExecutePolicyQueryKey>
  >({
    queryKey: getActionExecutePolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ExecutePolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionExecutePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionExecutePolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ExecutePolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionExecutePolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionExecutePolicyMutationKey() {
  return ['#Action=ExecutePolicy', '/#Action=ExecutePolicy', 'POST'] as const
}

export function getPostActionExecutePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ExecutePolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=ExecutePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionExecutePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ExecutePolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionExecutePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExecutePolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ExecutePolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=ExecutePolicy']['post']>[1]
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
    const mutationDefaults = getPostActionExecutePolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionExitStandbyQueryKey(
  options: Parameters<(typeof client)['#Action=ExitStandby']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ExitStandby', '/#Action=ExitStandby', keyArgs] as const
}

export function getActionExitStandbyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ExitStandby']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionExitStandbyQueryKey>
  >({
    queryKey: getActionExitStandbyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ExitStandby'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionExitStandby<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionExitStandbyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ExitStandby']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionExitStandbyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionExitStandbyMutationKey() {
  return ['#Action=ExitStandby', '/#Action=ExitStandby', 'POST'] as const
}

export function getPostActionExitStandbyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ExitStandby']['post']>[0]
      options: Parameters<(typeof client)['#Action=ExitStandby']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionExitStandbyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ExitStandby'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionExitStandby<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExitStandby']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ExitStandby']['post']>[0]
            options: Parameters<(typeof client)['#Action=ExitStandby']['post']>[1]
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
    const mutationDefaults = getPostActionExitStandbyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetPredictiveScalingForecastQueryKey(
  options: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetPredictiveScalingForecast',
    '/#Action=GetPredictiveScalingForecast',
    keyArgs,
  ] as const
}

export function getActionGetPredictiveScalingForecastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetPredictiveScalingForecastQueryKey>
  >({
    queryKey: getActionGetPredictiveScalingForecastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetPredictiveScalingForecast'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetPredictiveScalingForecast<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetPredictiveScalingForecastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetPredictiveScalingForecastQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionGetPredictiveScalingForecastMutationKey() {
  return [
    '#Action=GetPredictiveScalingForecast',
    '/#Action=GetPredictiveScalingForecast',
    'POST',
  ] as const
}

export function getPostActionGetPredictiveScalingForecastMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetPredictiveScalingForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetPredictiveScalingForecast'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetPredictiveScalingForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetPredictiveScalingForecast']['post']>[1]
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
    const mutationDefaults = getPostActionGetPredictiveScalingForecastMutationOptions<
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

export function getActionPutLifecycleHookQueryKey(
  options: Parameters<(typeof client)['#Action=PutLifecycleHook']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutLifecycleHook', '/#Action=PutLifecycleHook', keyArgs] as const
}

export function getActionPutLifecycleHookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutLifecycleHook']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutLifecycleHookQueryKey>
  >({
    queryKey: getActionPutLifecycleHookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutLifecycleHook'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutLifecycleHook<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutLifecycleHookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutLifecycleHook']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutLifecycleHookQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutLifecycleHookMutationKey() {
  return ['#Action=PutLifecycleHook', '/#Action=PutLifecycleHook', 'POST'] as const
}

export function getPostActionPutLifecycleHookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutLifecycleHook']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutLifecycleHook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutLifecycleHookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutLifecycleHook'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutLifecycleHook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutLifecycleHook']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutLifecycleHook']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutLifecycleHook']['post']>[1]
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
    const mutationDefaults = getPostActionPutLifecycleHookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutNotificationConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutNotificationConfiguration',
    '/#Action=PutNotificationConfiguration',
    keyArgs,
  ] as const
}

export function getActionPutNotificationConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutNotificationConfigurationQueryKey>
  >({
    queryKey: getActionPutNotificationConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutNotificationConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutNotificationConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutNotificationConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionPutNotificationConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionPutNotificationConfigurationMutationKey() {
  return [
    '#Action=PutNotificationConfiguration',
    '/#Action=PutNotificationConfiguration',
    'POST',
  ] as const
}

export function getPostActionPutNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutNotificationConfiguration'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutNotificationConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutNotificationConfiguration']['post']>[1]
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
    const mutationDefaults = getPostActionPutNotificationConfigurationMutationOptions<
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

export function getActionPutScalingPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutScalingPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutScalingPolicy', '/#Action=PutScalingPolicy', keyArgs] as const
}

export function getActionPutScalingPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutScalingPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutScalingPolicyQueryKey>
  >({
    queryKey: getActionPutScalingPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutScalingPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutScalingPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutScalingPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutScalingPolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutScalingPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutScalingPolicyMutationKey() {
  return ['#Action=PutScalingPolicy', '/#Action=PutScalingPolicy', 'POST'] as const
}

export function getPostActionPutScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutScalingPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutScalingPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutScalingPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutScalingPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutScalingPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutScalingPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutScalingPolicy']['post']>[1]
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
    const mutationDefaults = getPostActionPutScalingPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPutScheduledUpdateGroupActionQueryKey(
  options: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutScheduledUpdateGroupAction',
    '/#Action=PutScheduledUpdateGroupAction',
    keyArgs,
  ] as const
}

export function getActionPutScheduledUpdateGroupActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutScheduledUpdateGroupActionQueryKey>
  >({
    queryKey: getActionPutScheduledUpdateGroupActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutScheduledUpdateGroupAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutScheduledUpdateGroupAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutScheduledUpdateGroupActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionPutScheduledUpdateGroupActionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionPutScheduledUpdateGroupActionMutationKey() {
  return [
    '#Action=PutScheduledUpdateGroupAction',
    '/#Action=PutScheduledUpdateGroupAction',
    'POST',
  ] as const
}

export function getPostActionPutScheduledUpdateGroupActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutScheduledUpdateGroupActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutScheduledUpdateGroupAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutScheduledUpdateGroupAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutScheduledUpdateGroupAction']['post']>[1]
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
    const mutationDefaults = getPostActionPutScheduledUpdateGroupActionMutationOptions<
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

export function getActionPutWarmPoolQueryKey(
  options: Parameters<(typeof client)['#Action=PutWarmPool']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutWarmPool', '/#Action=PutWarmPool', keyArgs] as const
}

export function getActionPutWarmPoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutWarmPool']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutWarmPoolQueryKey>
  >({
    queryKey: getActionPutWarmPoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutWarmPool'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPutWarmPool<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutWarmPoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutWarmPool']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutWarmPoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPutWarmPoolMutationKey() {
  return ['#Action=PutWarmPool', '/#Action=PutWarmPool', 'POST'] as const
}

export function getPostActionPutWarmPoolMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutWarmPool']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutWarmPool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutWarmPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutWarmPool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPutWarmPool<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutWarmPool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutWarmPool']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutWarmPool']['post']>[1]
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
    const mutationDefaults = getPostActionPutWarmPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionRecordLifecycleActionHeartbeatQueryKey(
  options: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RecordLifecycleActionHeartbeat',
    '/#Action=RecordLifecycleActionHeartbeat',
    keyArgs,
  ] as const
}

export function getActionRecordLifecycleActionHeartbeatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRecordLifecycleActionHeartbeatQueryKey>
  >({
    queryKey: getActionRecordLifecycleActionHeartbeatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RecordLifecycleActionHeartbeat'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRecordLifecycleActionHeartbeat<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRecordLifecycleActionHeartbeatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRecordLifecycleActionHeartbeatQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionRecordLifecycleActionHeartbeatMutationKey() {
  return [
    '#Action=RecordLifecycleActionHeartbeat',
    '/#Action=RecordLifecycleActionHeartbeat',
    'POST',
  ] as const
}

export function getPostActionRecordLifecycleActionHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>[0]
      options: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRecordLifecycleActionHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RecordLifecycleActionHeartbeat'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRecordLifecycleActionHeartbeat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=RecordLifecycleActionHeartbeat']['post']
            >[1]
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
    const mutationDefaults = getPostActionRecordLifecycleActionHeartbeatMutationOptions<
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

export function getActionResumeProcessesQueryKey(
  options: Parameters<(typeof client)['#Action=ResumeProcesses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResumeProcesses', '/#Action=ResumeProcesses', keyArgs] as const
}

export function getActionResumeProcessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResumeProcesses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResumeProcessesQueryKey>
  >({
    queryKey: getActionResumeProcessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResumeProcesses'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionResumeProcesses<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionResumeProcessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResumeProcesses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionResumeProcessesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionResumeProcessesMutationKey() {
  return ['#Action=ResumeProcesses', '/#Action=ResumeProcesses', 'POST'] as const
}

export function getPostActionResumeProcessesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResumeProcesses']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResumeProcesses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResumeProcessesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResumeProcesses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionResumeProcesses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResumeProcesses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ResumeProcesses']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResumeProcesses']['post']>[1]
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
    const mutationDefaults = getPostActionResumeProcessesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionRollbackInstanceRefreshQueryKey(
  options: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RollbackInstanceRefresh', '/#Action=RollbackInstanceRefresh', keyArgs] as const
}

export function getActionRollbackInstanceRefreshQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRollbackInstanceRefreshQueryKey>
  >({
    queryKey: getActionRollbackInstanceRefreshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RollbackInstanceRefresh'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRollbackInstanceRefresh<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRollbackInstanceRefreshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRollbackInstanceRefreshQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionRollbackInstanceRefreshMutationKey() {
  return ['#Action=RollbackInstanceRefresh', '/#Action=RollbackInstanceRefresh', 'POST'] as const
}

export function getPostActionRollbackInstanceRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['post']>[0]
      options: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRollbackInstanceRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RollbackInstanceRefresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRollbackInstanceRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RollbackInstanceRefresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['post']>[0]
            options: Parameters<(typeof client)['#Action=RollbackInstanceRefresh']['post']>[1]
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
    const mutationDefaults = getPostActionRollbackInstanceRefreshMutationOptions<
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

export function getActionSetDesiredCapacityQueryKey(
  options: Parameters<(typeof client)['#Action=SetDesiredCapacity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetDesiredCapacity', '/#Action=SetDesiredCapacity', keyArgs] as const
}

export function getActionSetDesiredCapacityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetDesiredCapacity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetDesiredCapacityQueryKey>
  >({
    queryKey: getActionSetDesiredCapacityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetDesiredCapacity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetDesiredCapacity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetDesiredCapacityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetDesiredCapacity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetDesiredCapacityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetDesiredCapacityMutationKey() {
  return ['#Action=SetDesiredCapacity', '/#Action=SetDesiredCapacity', 'POST'] as const
}

export function getPostActionSetDesiredCapacityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetDesiredCapacity']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetDesiredCapacity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetDesiredCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetDesiredCapacity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetDesiredCapacity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetDesiredCapacity']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetDesiredCapacity']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetDesiredCapacity']['post']>[1]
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
    const mutationDefaults = getPostActionSetDesiredCapacityMutationOptions<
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

export function getActionSetInstanceHealthQueryKey(
  options: Parameters<(typeof client)['#Action=SetInstanceHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetInstanceHealth', '/#Action=SetInstanceHealth', keyArgs] as const
}

export function getActionSetInstanceHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetInstanceHealth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetInstanceHealthQueryKey>
  >({
    queryKey: getActionSetInstanceHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetInstanceHealth'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetInstanceHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetInstanceHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetInstanceHealth']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetInstanceHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetInstanceHealthMutationKey() {
  return ['#Action=SetInstanceHealth', '/#Action=SetInstanceHealth', 'POST'] as const
}

export function getPostActionSetInstanceHealthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetInstanceHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetInstanceHealth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetInstanceHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetInstanceHealth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetInstanceHealth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetInstanceHealth']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetInstanceHealth']['post']>[1]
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
    const mutationDefaults = getPostActionSetInstanceHealthMutationOptions<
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

export function getActionSetInstanceProtectionQueryKey(
  options: Parameters<(typeof client)['#Action=SetInstanceProtection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetInstanceProtection', '/#Action=SetInstanceProtection', keyArgs] as const
}

export function getActionSetInstanceProtectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetInstanceProtection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetInstanceProtectionQueryKey>
  >({
    queryKey: getActionSetInstanceProtectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetInstanceProtection'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetInstanceProtection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetInstanceProtectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetInstanceProtection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetInstanceProtectionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetInstanceProtectionMutationKey() {
  return ['#Action=SetInstanceProtection', '/#Action=SetInstanceProtection', 'POST'] as const
}

export function getPostActionSetInstanceProtectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetInstanceProtection']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetInstanceProtection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetInstanceProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetInstanceProtection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetInstanceProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetInstanceProtection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetInstanceProtection']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetInstanceProtection']['post']>[1]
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
    const mutationDefaults = getPostActionSetInstanceProtectionMutationOptions<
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

export function getActionStartInstanceRefreshQueryKey(
  options: Parameters<(typeof client)['#Action=StartInstanceRefresh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartInstanceRefresh', '/#Action=StartInstanceRefresh', keyArgs] as const
}

export function getActionStartInstanceRefreshQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StartInstanceRefresh']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStartInstanceRefreshQueryKey>
  >({
    queryKey: getActionStartInstanceRefreshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StartInstanceRefresh'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStartInstanceRefresh<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStartInstanceRefreshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartInstanceRefresh']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStartInstanceRefreshQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionStartInstanceRefreshMutationKey() {
  return ['#Action=StartInstanceRefresh', '/#Action=StartInstanceRefresh', 'POST'] as const
}

export function getPostActionStartInstanceRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartInstanceRefresh']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartInstanceRefresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartInstanceRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartInstanceRefresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionStartInstanceRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartInstanceRefresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartInstanceRefresh']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartInstanceRefresh']['post']>[1]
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
    const mutationDefaults = getPostActionStartInstanceRefreshMutationOptions<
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

export function getActionSuspendProcessesQueryKey(
  options: Parameters<(typeof client)['#Action=SuspendProcesses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SuspendProcesses', '/#Action=SuspendProcesses', keyArgs] as const
}

export function getActionSuspendProcessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SuspendProcesses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSuspendProcessesQueryKey>
  >({
    queryKey: getActionSuspendProcessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SuspendProcesses'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSuspendProcesses<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSuspendProcessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SuspendProcesses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSuspendProcessesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSuspendProcessesMutationKey() {
  return ['#Action=SuspendProcesses', '/#Action=SuspendProcesses', 'POST'] as const
}

export function getPostActionSuspendProcessesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SuspendProcesses']['post']>[0]
      options: Parameters<(typeof client)['#Action=SuspendProcesses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSuspendProcessesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SuspendProcesses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSuspendProcesses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SuspendProcesses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SuspendProcesses']['post']>[0]
            options: Parameters<(typeof client)['#Action=SuspendProcesses']['post']>[1]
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
    const mutationDefaults = getPostActionSuspendProcessesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionTerminateInstanceInAutoScalingGroupQueryKey(
  options: Parameters<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=TerminateInstanceInAutoScalingGroup',
    '/#Action=TerminateInstanceInAutoScalingGroup',
    keyArgs,
  ] as const
}

export function getActionTerminateInstanceInAutoScalingGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTerminateInstanceInAutoScalingGroupQueryKey>
  >({
    queryKey: getActionTerminateInstanceInAutoScalingGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TerminateInstanceInAutoScalingGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionTerminateInstanceInAutoScalingGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionTerminateInstanceInAutoScalingGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionTerminateInstanceInAutoScalingGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionTerminateInstanceInAutoScalingGroupMutationKey() {
  return [
    '#Action=TerminateInstanceInAutoScalingGroup',
    '/#Action=TerminateInstanceInAutoScalingGroup',
    'POST',
  ] as const
}

export function getPostActionTerminateInstanceInAutoScalingGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTerminateInstanceInAutoScalingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TerminateInstanceInAutoScalingGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionTerminateInstanceInAutoScalingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=TerminateInstanceInAutoScalingGroup']['post']
            >[1]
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
    const mutationDefaults = getPostActionTerminateInstanceInAutoScalingGroupMutationOptions<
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

export function getActionUpdateAutoScalingGroupQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateAutoScalingGroup', '/#Action=UpdateAutoScalingGroup', keyArgs] as const
}

export function getActionUpdateAutoScalingGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAutoScalingGroupQueryKey>
  >({
    queryKey: getActionUpdateAutoScalingGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAutoScalingGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUpdateAutoScalingGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateAutoScalingGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateAutoScalingGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionUpdateAutoScalingGroupMutationKey() {
  return ['#Action=UpdateAutoScalingGroup', '/#Action=UpdateAutoScalingGroup', 'POST'] as const
}

export function getPostActionUpdateAutoScalingGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAutoScalingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAutoScalingGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUpdateAutoScalingGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateAutoScalingGroup']['post']>[1]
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
    const mutationDefaults = getPostActionUpdateAutoScalingGroupMutationOptions<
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
