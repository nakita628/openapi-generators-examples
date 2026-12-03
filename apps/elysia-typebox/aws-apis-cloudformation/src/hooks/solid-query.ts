import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionActivateOrganizationsAccessKey() {
  return ['#Action=ActivateOrganizationsAccess'] as const
}

export function getActionActivateTypeKey() {
  return ['#Action=ActivateType'] as const
}

export function getActionBatchDescribeTypeConfigurationsKey() {
  return ['#Action=BatchDescribeTypeConfigurations'] as const
}

export function getActionCancelUpdateStackKey() {
  return ['#Action=CancelUpdateStack'] as const
}

export function getActionContinueUpdateRollbackKey() {
  return ['#Action=ContinueUpdateRollback'] as const
}

export function getActionCreateChangeSetKey() {
  return ['#Action=CreateChangeSet'] as const
}

export function getActionCreateStackKey() {
  return ['#Action=CreateStack'] as const
}

export function getActionCreateStackInstancesKey() {
  return ['#Action=CreateStackInstances'] as const
}

export function getActionCreateStackSetKey() {
  return ['#Action=CreateStackSet'] as const
}

export function getActionDeactivateOrganizationsAccessKey() {
  return ['#Action=DeactivateOrganizationsAccess'] as const
}

export function getActionDeactivateTypeKey() {
  return ['#Action=DeactivateType'] as const
}

export function getActionDeleteChangeSetKey() {
  return ['#Action=DeleteChangeSet'] as const
}

export function getActionDeleteStackKey() {
  return ['#Action=DeleteStack'] as const
}

export function getActionDeleteStackInstancesKey() {
  return ['#Action=DeleteStackInstances'] as const
}

export function getActionDeleteStackSetKey() {
  return ['#Action=DeleteStackSet'] as const
}

export function getActionDeregisterTypeKey() {
  return ['#Action=DeregisterType'] as const
}

export function getActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits'] as const
}

export function getActionDescribeChangeSetKey() {
  return ['#Action=DescribeChangeSet'] as const
}

export function getActionDescribeChangeSetHooksKey() {
  return ['#Action=DescribeChangeSetHooks'] as const
}

export function getActionDescribeOrganizationsAccessKey() {
  return ['#Action=DescribeOrganizationsAccess'] as const
}

export function getActionDescribePublisherKey() {
  return ['#Action=DescribePublisher'] as const
}

export function getActionDescribeStackDriftDetectionStatusKey() {
  return ['#Action=DescribeStackDriftDetectionStatus'] as const
}

export function getActionDescribeStackEventsKey() {
  return ['#Action=DescribeStackEvents'] as const
}

export function getActionDescribeStackInstanceKey() {
  return ['#Action=DescribeStackInstance'] as const
}

export function getActionDescribeStackResourceKey() {
  return ['#Action=DescribeStackResource'] as const
}

export function getActionDescribeStackResourceDriftsKey() {
  return ['#Action=DescribeStackResourceDrifts'] as const
}

export function getActionDescribeStackResourcesKey() {
  return ['#Action=DescribeStackResources'] as const
}

export function getActionDescribeStackSetKey() {
  return ['#Action=DescribeStackSet'] as const
}

export function getActionDescribeStackSetOperationKey() {
  return ['#Action=DescribeStackSetOperation'] as const
}

export function getActionDescribeStacksKey() {
  return ['#Action=DescribeStacks'] as const
}

export function getActionDescribeTypeKey() {
  return ['#Action=DescribeType'] as const
}

export function getActionDescribeTypeRegistrationKey() {
  return ['#Action=DescribeTypeRegistration'] as const
}

export function getActionDetectStackDriftKey() {
  return ['#Action=DetectStackDrift'] as const
}

export function getActionDetectStackResourceDriftKey() {
  return ['#Action=DetectStackResourceDrift'] as const
}

export function getActionDetectStackSetDriftKey() {
  return ['#Action=DetectStackSetDrift'] as const
}

export function getActionEstimateTemplateCostKey() {
  return ['#Action=EstimateTemplateCost'] as const
}

export function getActionExecuteChangeSetKey() {
  return ['#Action=ExecuteChangeSet'] as const
}

export function getActionGetStackPolicyKey() {
  return ['#Action=GetStackPolicy'] as const
}

export function getActionGetTemplateKey() {
  return ['#Action=GetTemplate'] as const
}

export function getActionGetTemplateSummaryKey() {
  return ['#Action=GetTemplateSummary'] as const
}

export function getActionImportStacksToStackSetKey() {
  return ['#Action=ImportStacksToStackSet'] as const
}

export function getActionListChangeSetsKey() {
  return ['#Action=ListChangeSets'] as const
}

export function getActionListExportsKey() {
  return ['#Action=ListExports'] as const
}

export function getActionListImportsKey() {
  return ['#Action=ListImports'] as const
}

export function getActionListStackInstanceResourceDriftsKey() {
  return ['#Action=ListStackInstanceResourceDrifts'] as const
}

export function getActionListStackInstancesKey() {
  return ['#Action=ListStackInstances'] as const
}

export function getActionListStackResourcesKey() {
  return ['#Action=ListStackResources'] as const
}

export function getActionListStackSetOperationResultsKey() {
  return ['#Action=ListStackSetOperationResults'] as const
}

export function getActionListStackSetOperationsKey() {
  return ['#Action=ListStackSetOperations'] as const
}

export function getActionListStackSetsKey() {
  return ['#Action=ListStackSets'] as const
}

export function getActionListStacksKey() {
  return ['#Action=ListStacks'] as const
}

export function getActionListTypeRegistrationsKey() {
  return ['#Action=ListTypeRegistrations'] as const
}

export function getActionListTypeVersionsKey() {
  return ['#Action=ListTypeVersions'] as const
}

export function getActionListTypesKey() {
  return ['#Action=ListTypes'] as const
}

export function getActionPublishTypeKey() {
  return ['#Action=PublishType'] as const
}

export function getActionRecordHandlerProgressKey() {
  return ['#Action=RecordHandlerProgress'] as const
}

export function getActionRegisterPublisherKey() {
  return ['#Action=RegisterPublisher'] as const
}

export function getActionRegisterTypeKey() {
  return ['#Action=RegisterType'] as const
}

export function getActionRollbackStackKey() {
  return ['#Action=RollbackStack'] as const
}

export function getActionSetStackPolicyKey() {
  return ['#Action=SetStackPolicy'] as const
}

export function getActionSetTypeConfigurationKey() {
  return ['#Action=SetTypeConfiguration'] as const
}

export function getActionSetTypeDefaultVersionKey() {
  return ['#Action=SetTypeDefaultVersion'] as const
}

export function getActionSignalResourceKey() {
  return ['#Action=SignalResource'] as const
}

export function getActionStopStackSetOperationKey() {
  return ['#Action=StopStackSetOperation'] as const
}

export function getActionTestTypeKey() {
  return ['#Action=TestType'] as const
}

export function getActionUpdateStackKey() {
  return ['#Action=UpdateStack'] as const
}

export function getActionUpdateStackInstancesKey() {
  return ['#Action=UpdateStackInstances'] as const
}

export function getActionUpdateStackSetKey() {
  return ['#Action=UpdateStackSet'] as const
}

export function getActionUpdateTerminationProtectionKey() {
  return ['#Action=UpdateTerminationProtection'] as const
}

export function getActionValidateTemplateKey() {
  return ['#Action=ValidateTemplate'] as const
}

export function getActionActivateOrganizationsAccessQueryKey(
  options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ActivateOrganizationsAccess',
    '/#Action=ActivateOrganizationsAccess',
    keyArgs,
  ] as const
}

export function getActionActivateOrganizationsAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionActivateOrganizationsAccessQueryKey>
  >({
    queryKey: getActionActivateOrganizationsAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ActivateOrganizationsAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionActivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionActivateOrganizationsAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionActivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionActivateOrganizationsAccessMutationKey() {
  return [
    '#Action=ActivateOrganizationsAccess',
    '/#Action=ActivateOrganizationsAccess',
    'POST',
  ] as const
}

export function getPostActionActivateOrganizationsAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionActivateOrganizationsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ActivateOrganizationsAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionActivateOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>[1]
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
    const mutationDefaults = getPostActionActivateOrganizationsAccessMutationOptions<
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

export function getActionActivateTypeQueryKey(
  options: Parameters<(typeof client)['#Action=ActivateType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ActivateType', '/#Action=ActivateType', keyArgs] as const
}

export function getActionActivateTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ActivateType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionActivateTypeQueryKey>
  >({
    queryKey: getActionActivateTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ActivateType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionActivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionActivateTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionActivateTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionActivateTypeMutationKey() {
  return ['#Action=ActivateType', '/#Action=ActivateType', 'POST'] as const
}

export function getPostActionActivateTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ActivateType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ActivateType']['post']>[0]
      options: Parameters<(typeof client)['#Action=ActivateType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionActivateTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ActivateType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionActivateType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ActivateType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ActivateType']['post']>[0]
            options: Parameters<(typeof client)['#Action=ActivateType']['post']>[1]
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
    const mutationDefaults = getPostActionActivateTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionBatchDescribeTypeConfigurationsQueryKey(
  options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchDescribeTypeConfigurations',
    '/#Action=BatchDescribeTypeConfigurations',
    keyArgs,
  ] as const
}

export function getActionBatchDescribeTypeConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchDescribeTypeConfigurationsQueryKey>
  >({
    queryKey: getActionBatchDescribeTypeConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchDescribeTypeConfigurations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionBatchDescribeTypeConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionBatchDescribeTypeConfigurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionBatchDescribeTypeConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionBatchDescribeTypeConfigurationsMutationKey() {
  return [
    '#Action=BatchDescribeTypeConfigurations',
    '/#Action=BatchDescribeTypeConfigurations',
    'POST',
  ] as const
}

export function getPostActionBatchDescribeTypeConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchDescribeTypeConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchDescribeTypeConfigurations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionBatchDescribeTypeConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=BatchDescribeTypeConfigurations']['post']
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
    const mutationDefaults = getPostActionBatchDescribeTypeConfigurationsMutationOptions<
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

export function getActionCancelUpdateStackQueryKey(
  options: Parameters<(typeof client)['#Action=CancelUpdateStack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelUpdateStack', '/#Action=CancelUpdateStack', keyArgs] as const
}

export function getActionCancelUpdateStackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CancelUpdateStack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCancelUpdateStackQueryKey>
  >({
    queryKey: getActionCancelUpdateStackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CancelUpdateStack'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCancelUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCancelUpdateStackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelUpdateStack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCancelUpdateStackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCancelUpdateStackMutationKey() {
  return ['#Action=CancelUpdateStack', '/#Action=CancelUpdateStack', 'POST'] as const
}

export function getPostActionCancelUpdateStackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CancelUpdateStack']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelUpdateStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCancelUpdateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CancelUpdateStack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCancelUpdateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CancelUpdateStack']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelUpdateStack']['post']>[1]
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
    const mutationDefaults = getPostActionCancelUpdateStackMutationOptions<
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

export function getActionContinueUpdateRollbackQueryKey(
  options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ContinueUpdateRollback', '/#Action=ContinueUpdateRollback', keyArgs] as const
}

export function getActionContinueUpdateRollbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionContinueUpdateRollbackQueryKey>
  >({
    queryKey: getActionContinueUpdateRollbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ContinueUpdateRollback'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionContinueUpdateRollback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionContinueUpdateRollbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionContinueUpdateRollbackQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionContinueUpdateRollbackMutationKey() {
  return ['#Action=ContinueUpdateRollback', '/#Action=ContinueUpdateRollback', 'POST'] as const
}

export function getPostActionContinueUpdateRollbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['post']>[0]
      options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionContinueUpdateRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ContinueUpdateRollback'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionContinueUpdateRollback<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['post']>[0]
            options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['post']>[1]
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
    const mutationDefaults = getPostActionContinueUpdateRollbackMutationOptions<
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

export function getActionCreateChangeSetQueryKey(
  options: Parameters<(typeof client)['#Action=CreateChangeSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateChangeSet', '/#Action=CreateChangeSet', keyArgs] as const
}

export function getActionCreateChangeSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateChangeSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateChangeSetQueryKey>
  >({
    queryKey: getActionCreateChangeSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateChangeSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateChangeSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateChangeSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateChangeSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateChangeSetMutationKey() {
  return ['#Action=CreateChangeSet', '/#Action=CreateChangeSet', 'POST'] as const
}

export function getPostActionCreateChangeSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateChangeSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateChangeSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateChangeSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateChangeSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateChangeSet']['post']>[1]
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
    const mutationDefaults = getPostActionCreateChangeSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCreateStackQueryKey(
  options: Parameters<(typeof client)['#Action=CreateStack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateStack', '/#Action=CreateStack', keyArgs] as const
}

export function getActionCreateStackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateStack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateStackQueryKey>
  >({
    queryKey: getActionCreateStackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateStack'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateStackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateStackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateStackMutationKey() {
  return ['#Action=CreateStack', '/#Action=CreateStack', 'POST'] as const
}

export function getPostActionCreateStackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateStack']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateStack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateStack']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateStack']['post']>[1]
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
    const mutationDefaults = getPostActionCreateStackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCreateStackInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=CreateStackInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateStackInstances', '/#Action=CreateStackInstances', keyArgs] as const
}

export function getActionCreateStackInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateStackInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateStackInstancesQueryKey>
  >({
    queryKey: getActionCreateStackInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateStackInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateStackInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateStackInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateStackInstancesMutationKey() {
  return ['#Action=CreateStackInstances', '/#Action=CreateStackInstances', 'POST'] as const
}

export function getPostActionCreateStackInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateStackInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateStackInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateStackInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateStackInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateStackInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateStackInstances']['post']>[1]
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
    const mutationDefaults = getPostActionCreateStackInstancesMutationOptions<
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

export function getActionCreateStackSetQueryKey(
  options: Parameters<(typeof client)['#Action=CreateStackSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateStackSet', '/#Action=CreateStackSet', keyArgs] as const
}

export function getActionCreateStackSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateStackSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateStackSetQueryKey>
  >({
    queryKey: getActionCreateStackSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateStackSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateStackSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateStackSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateStackSetMutationKey() {
  return ['#Action=CreateStackSet', '/#Action=CreateStackSet', 'POST'] as const
}

export function getPostActionCreateStackSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateStackSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateStackSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateStackSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateStackSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateStackSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateStackSet']['post']>[1]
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
    const mutationDefaults = getPostActionCreateStackSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeactivateOrganizationsAccessQueryKey(
  options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeactivateOrganizationsAccess',
    '/#Action=DeactivateOrganizationsAccess',
    keyArgs,
  ] as const
}

export function getActionDeactivateOrganizationsAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeactivateOrganizationsAccessQueryKey>
  >({
    queryKey: getActionDeactivateOrganizationsAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeactivateOrganizationsAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeactivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeactivateOrganizationsAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeactivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeactivateOrganizationsAccessMutationKey() {
  return [
    '#Action=DeactivateOrganizationsAccess',
    '/#Action=DeactivateOrganizationsAccess',
    'POST',
  ] as const
}

export function getPostActionDeactivateOrganizationsAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeactivateOrganizationsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeactivateOrganizationsAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeactivateOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>[1]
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
    const mutationDefaults = getPostActionDeactivateOrganizationsAccessMutationOptions<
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

export function getActionDeactivateTypeQueryKey(
  options: Parameters<(typeof client)['#Action=DeactivateType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeactivateType', '/#Action=DeactivateType', keyArgs] as const
}

export function getActionDeactivateTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeactivateType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeactivateTypeQueryKey>
  >({
    queryKey: getActionDeactivateTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeactivateType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeactivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeactivateTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeactivateTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeactivateTypeMutationKey() {
  return ['#Action=DeactivateType', '/#Action=DeactivateType', 'POST'] as const
}

export function getPostActionDeactivateTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeactivateType']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeactivateType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeactivateTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeactivateType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeactivateType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeactivateType']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeactivateType']['post']>[1]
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
    const mutationDefaults = getPostActionDeactivateTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteChangeSetQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteChangeSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteChangeSet', '/#Action=DeleteChangeSet', keyArgs] as const
}

export function getActionDeleteChangeSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteChangeSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteChangeSetQueryKey>
  >({
    queryKey: getActionDeleteChangeSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteChangeSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteChangeSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteChangeSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteChangeSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteChangeSetMutationKey() {
  return ['#Action=DeleteChangeSet', '/#Action=DeleteChangeSet', 'POST'] as const
}

export function getPostActionDeleteChangeSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteChangeSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteChangeSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteChangeSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteChangeSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteChangeSet']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteChangeSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteStackQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteStack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteStack', '/#Action=DeleteStack', keyArgs] as const
}

export function getActionDeleteStackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteStack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteStackQueryKey>
  >({
    queryKey: getActionDeleteStackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteStack'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteStackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteStackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteStackMutationKey() {
  return ['#Action=DeleteStack', '/#Action=DeleteStack', 'POST'] as const
}

export function getPostActionDeleteStackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteStack']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteStack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteStack']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteStack']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteStackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteStackInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteStackInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteStackInstances', '/#Action=DeleteStackInstances', keyArgs] as const
}

export function getActionDeleteStackInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteStackInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteStackInstancesQueryKey>
  >({
    queryKey: getActionDeleteStackInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteStackInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteStackInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteStackInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteStackInstancesMutationKey() {
  return ['#Action=DeleteStackInstances', '/#Action=DeleteStackInstances', 'POST'] as const
}

export function getPostActionDeleteStackInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteStackInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteStackInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteStackInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteStackInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteStackInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteStackInstances']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteStackInstancesMutationOptions<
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

export function getActionDeleteStackSetQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteStackSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteStackSet', '/#Action=DeleteStackSet', keyArgs] as const
}

export function getActionDeleteStackSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteStackSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteStackSetQueryKey>
  >({
    queryKey: getActionDeleteStackSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteStackSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteStackSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteStackSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteStackSetMutationKey() {
  return ['#Action=DeleteStackSet', '/#Action=DeleteStackSet', 'POST'] as const
}

export function getPostActionDeleteStackSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteStackSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteStackSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteStackSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteStackSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteStackSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteStackSet']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteStackSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeregisterTypeQueryKey(
  options: Parameters<(typeof client)['#Action=DeregisterType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeregisterType', '/#Action=DeregisterType', keyArgs] as const
}

export function getActionDeregisterTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeregisterType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeregisterTypeQueryKey>
  >({
    queryKey: getActionDeregisterTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeregisterType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeregisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeregisterTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeregisterTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeregisterTypeMutationKey() {
  return ['#Action=DeregisterType', '/#Action=DeregisterType', 'POST'] as const
}

export function getPostActionDeregisterTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeregisterType']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeregisterType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeregisterTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeregisterType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeregisterType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeregisterType']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeregisterType']['post']>[1]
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
    const mutationDefaults = getPostActionDeregisterTypeMutationOptions<TError, TOnMutateResult>()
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
      body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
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
            body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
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

export function getActionDescribeChangeSetQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeChangeSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeChangeSet', '/#Action=DescribeChangeSet', keyArgs] as const
}

export function getActionDescribeChangeSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeChangeSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeChangeSetQueryKey>
  >({
    queryKey: getActionDescribeChangeSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeChangeSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeChangeSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeChangeSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeChangeSetMutationKey() {
  return ['#Action=DescribeChangeSet', '/#Action=DescribeChangeSet', 'POST'] as const
}

export function getPostActionDescribeChangeSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeChangeSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeChangeSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeChangeSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeChangeSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeChangeSet']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeChangeSetMutationOptions<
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

export function getActionDescribeChangeSetHooksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeChangeSetHooks', '/#Action=DescribeChangeSetHooks', keyArgs] as const
}

export function getActionDescribeChangeSetHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeChangeSetHooksQueryKey>
  >({
    queryKey: getActionDescribeChangeSetHooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeChangeSetHooks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeChangeSetHooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeChangeSetHooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeChangeSetHooksQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeChangeSetHooksMutationKey() {
  return ['#Action=DescribeChangeSetHooks', '/#Action=DescribeChangeSetHooks', 'POST'] as const
}

export function getPostActionDescribeChangeSetHooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeChangeSetHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeChangeSetHooks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeChangeSetHooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeChangeSetHooksMutationOptions<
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

export function getActionDescribeOrganizationsAccessQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeOrganizationsAccess',
    '/#Action=DescribeOrganizationsAccess',
    keyArgs,
  ] as const
}

export function getActionDescribeOrganizationsAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeOrganizationsAccessQueryKey>
  >({
    queryKey: getActionDescribeOrganizationsAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeOrganizationsAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeOrganizationsAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeOrganizationsAccessMutationKey() {
  return [
    '#Action=DescribeOrganizationsAccess',
    '/#Action=DescribeOrganizationsAccess',
    'POST',
  ] as const
}

export function getPostActionDescribeOrganizationsAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeOrganizationsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeOrganizationsAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeOrganizationsAccessMutationOptions<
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

export function getActionDescribePublisherQueryKey(
  options: Parameters<(typeof client)['#Action=DescribePublisher']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribePublisher', '/#Action=DescribePublisher', keyArgs] as const
}

export function getActionDescribePublisherQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribePublisher']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribePublisherQueryKey>
  >({
    queryKey: getActionDescribePublisherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribePublisher'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribePublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribePublisherQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePublisher']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribePublisherQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribePublisherMutationKey() {
  return ['#Action=DescribePublisher', '/#Action=DescribePublisher', 'POST'] as const
}

export function getPostActionDescribePublisherMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribePublisher']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePublisher']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribePublisherMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribePublisher'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribePublisher<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribePublisher']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribePublisher']['post']>[1]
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
    const mutationDefaults = getPostActionDescribePublisherMutationOptions<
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

export function getActionDescribeStackDriftDetectionStatusQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeStackDriftDetectionStatus',
    '/#Action=DescribeStackDriftDetectionStatus',
    keyArgs,
  ] as const
}

export function getActionDescribeStackDriftDetectionStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackDriftDetectionStatusQueryKey>
  >({
    queryKey: getActionDescribeStackDriftDetectionStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackDriftDetectionStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackDriftDetectionStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>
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
              ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackDriftDetectionStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeStackDriftDetectionStatusQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeStackDriftDetectionStatusMutationKey() {
  return [
    '#Action=DescribeStackDriftDetectionStatus',
    '/#Action=DescribeStackDriftDetectionStatus',
    'POST',
  ] as const
}

export function getPostActionDescribeStackDriftDetectionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackDriftDetectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackDriftDetectionStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackDriftDetectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>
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
              ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']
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
    const mutationDefaults = getPostActionDescribeStackDriftDetectionStatusMutationOptions<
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

export function getActionDescribeStackEventsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStackEvents', '/#Action=DescribeStackEvents', keyArgs] as const
}

export function getActionDescribeStackEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackEvents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackEventsQueryKey>
  >({
    queryKey: getActionDescribeStackEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackEvents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackEvents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeStackEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeStackEventsMutationKey() {
  return ['#Action=DescribeStackEvents', '/#Action=DescribeStackEvents', 'POST'] as const
}

export function getPostActionDescribeStackEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackEvents']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackEvents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackEvents']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackEvents']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackEventsMutationOptions<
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

export function getActionDescribeStackInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStackInstance', '/#Action=DescribeStackInstance', keyArgs] as const
}

export function getActionDescribeStackInstanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackInstance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackInstanceQueryKey>
  >({
    queryKey: getActionDescribeStackInstanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackInstanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackInstance']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeStackInstanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeStackInstanceMutationKey() {
  return ['#Action=DescribeStackInstance', '/#Action=DescribeStackInstance', 'POST'] as const
}

export function getPostActionDescribeStackInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackInstance']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackInstanceMutationOptions<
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

export function getActionDescribeStackResourceQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStackResource', '/#Action=DescribeStackResource', keyArgs] as const
}

export function getActionDescribeStackResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackResourceQueryKey>
  >({
    queryKey: getActionDescribeStackResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeStackResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeStackResourceMutationKey() {
  return ['#Action=DescribeStackResource', '/#Action=DescribeStackResource', 'POST'] as const
}

export function getPostActionDescribeStackResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackResource']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackResourceMutationOptions<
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

export function getActionDescribeStackResourceDriftsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeStackResourceDrifts',
    '/#Action=DescribeStackResourceDrifts',
    keyArgs,
  ] as const
}

export function getActionDescribeStackResourceDriftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackResourceDriftsQueryKey>
  >({
    queryKey: getActionDescribeStackResourceDriftsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackResourceDrifts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackResourceDriftsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeStackResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeStackResourceDriftsMutationKey() {
  return [
    '#Action=DescribeStackResourceDrifts',
    '/#Action=DescribeStackResourceDrifts',
    'POST',
  ] as const
}

export function getPostActionDescribeStackResourceDriftsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackResourceDriftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackResourceDrifts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackResourceDrifts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackResourceDriftsMutationOptions<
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

export function getActionDescribeStackResourcesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackResources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStackResources', '/#Action=DescribeStackResources', keyArgs] as const
}

export function getActionDescribeStackResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackResources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackResourcesQueryKey>
  >({
    queryKey: getActionDescribeStackResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackResources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeStackResourcesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeStackResourcesMutationKey() {
  return ['#Action=DescribeStackResources', '/#Action=DescribeStackResources', 'POST'] as const
}

export function getPostActionDescribeStackResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackResources']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackResources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackResources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackResources']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackResources']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackResourcesMutationOptions<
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

export function getActionDescribeStackSetQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStackSet', '/#Action=DescribeStackSet', keyArgs] as const
}

export function getActionDescribeStackSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackSetQueryKey>
  >({
    queryKey: getActionDescribeStackSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeStackSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeStackSetMutationKey() {
  return ['#Action=DescribeStackSet', '/#Action=DescribeStackSet', 'POST'] as const
}

export function getPostActionDescribeStackSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackSet']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeStackSetOperationQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeStackSetOperation',
    '/#Action=DescribeStackSetOperation',
    keyArgs,
  ] as const
}

export function getActionDescribeStackSetOperationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStackSetOperationQueryKey>
  >({
    queryKey: getActionDescribeStackSetOperationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStackSetOperation'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStackSetOperationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeStackSetOperationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeStackSetOperationMutationKey() {
  return [
    '#Action=DescribeStackSetOperation',
    '/#Action=DescribeStackSetOperation',
    'POST',
  ] as const
}

export function getPostActionDescribeStackSetOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStackSetOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStackSetOperation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStackSetOperation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStackSetOperationMutationOptions<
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

export function getActionDescribeStacksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStacks', '/#Action=DescribeStacks', keyArgs] as const
}

export function getActionDescribeStacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStacks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStacksQueryKey>
  >({
    queryKey: getActionDescribeStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStacks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeStacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStacks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeStacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeStacksMutationKey() {
  return ['#Action=DescribeStacks', '/#Action=DescribeStacks', 'POST'] as const
}

export function getPostActionDescribeStacksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeStacks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStacks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStacks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeStacks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeStacks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStacks']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeStacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeTypeQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeType', '/#Action=DescribeType', keyArgs] as const
}

export function getActionDescribeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTypeQueryKey>
  >({
    queryKey: getActionDescribeTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeTypeMutationKey() {
  return ['#Action=DescribeType', '/#Action=DescribeType', 'POST'] as const
}

export function getPostActionDescribeTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeType']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeType']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeType']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeTypeRegistrationQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTypeRegistration', '/#Action=DescribeTypeRegistration', keyArgs] as const
}

export function getActionDescribeTypeRegistrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTypeRegistrationQueryKey>
  >({
    queryKey: getActionDescribeTypeRegistrationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTypeRegistration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeTypeRegistration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeTypeRegistrationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeTypeRegistrationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeTypeRegistrationMutationKey() {
  return ['#Action=DescribeTypeRegistration', '/#Action=DescribeTypeRegistration', 'POST'] as const
}

export function getPostActionDescribeTypeRegistrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTypeRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTypeRegistration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeTypeRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeTypeRegistrationMutationOptions<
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

export function getActionDetectStackDriftQueryKey(
  options: Parameters<(typeof client)['#Action=DetectStackDrift']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetectStackDrift', '/#Action=DetectStackDrift', keyArgs] as const
}

export function getActionDetectStackDriftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetectStackDrift']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetectStackDriftQueryKey>
  >({
    queryKey: getActionDetectStackDriftQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetectStackDrift'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetectStackDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetectStackDriftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackDrift']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDetectStackDriftQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDetectStackDriftMutationKey() {
  return ['#Action=DetectStackDrift', '/#Action=DetectStackDrift', 'POST'] as const
}

export function getPostActionDetectStackDriftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetectStackDrift']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetectStackDrift']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetectStackDriftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetectStackDrift'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetectStackDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetectStackDrift']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetectStackDrift']['post']>[1]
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
    const mutationDefaults = getPostActionDetectStackDriftMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDetectStackResourceDriftQueryKey(
  options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetectStackResourceDrift', '/#Action=DetectStackResourceDrift', keyArgs] as const
}

export function getActionDetectStackResourceDriftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetectStackResourceDriftQueryKey>
  >({
    queryKey: getActionDetectStackResourceDriftQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetectStackResourceDrift'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetectStackResourceDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetectStackResourceDriftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDetectStackResourceDriftQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDetectStackResourceDriftMutationKey() {
  return ['#Action=DetectStackResourceDrift', '/#Action=DetectStackResourceDrift', 'POST'] as const
}

export function getPostActionDetectStackResourceDriftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetectStackResourceDriftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetectStackResourceDrift'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetectStackResourceDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['post']>[1]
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
    const mutationDefaults = getPostActionDetectStackResourceDriftMutationOptions<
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

export function getActionDetectStackSetDriftQueryKey(
  options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DetectStackSetDrift', '/#Action=DetectStackSetDrift', keyArgs] as const
}

export function getActionDetectStackSetDriftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetectStackSetDriftQueryKey>
  >({
    queryKey: getActionDetectStackSetDriftQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetectStackSetDrift'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDetectStackSetDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDetectStackSetDriftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDetectStackSetDriftQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDetectStackSetDriftMutationKey() {
  return ['#Action=DetectStackSetDrift', '/#Action=DetectStackSetDrift', 'POST'] as const
}

export function getPostActionDetectStackSetDriftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetectStackSetDrift']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetectStackSetDriftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetectStackSetDrift'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDetectStackSetDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DetectStackSetDrift']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['post']>[1]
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
    const mutationDefaults = getPostActionDetectStackSetDriftMutationOptions<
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

export function getActionEstimateTemplateCostQueryKey(
  options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EstimateTemplateCost', '/#Action=EstimateTemplateCost', keyArgs] as const
}

export function getActionEstimateTemplateCostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEstimateTemplateCostQueryKey>
  >({
    queryKey: getActionEstimateTemplateCostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EstimateTemplateCost'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionEstimateTemplateCost<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionEstimateTemplateCostQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionEstimateTemplateCostQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionEstimateTemplateCostMutationKey() {
  return ['#Action=EstimateTemplateCost', '/#Action=EstimateTemplateCost', 'POST'] as const
}

export function getPostActionEstimateTemplateCostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EstimateTemplateCost']['post']>[0]
      options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEstimateTemplateCostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EstimateTemplateCost'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionEstimateTemplateCost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=EstimateTemplateCost']['post']>[0]
            options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['post']>[1]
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
    const mutationDefaults = getPostActionEstimateTemplateCostMutationOptions<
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

export function getActionExecuteChangeSetQueryKey(
  options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ExecuteChangeSet', '/#Action=ExecuteChangeSet', keyArgs] as const
}

export function getActionExecuteChangeSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionExecuteChangeSetQueryKey>
  >({
    queryKey: getActionExecuteChangeSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ExecuteChangeSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionExecuteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionExecuteChangeSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionExecuteChangeSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionExecuteChangeSetMutationKey() {
  return ['#Action=ExecuteChangeSet', '/#Action=ExecuteChangeSet', 'POST'] as const
}

export function getPostActionExecuteChangeSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ExecuteChangeSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionExecuteChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ExecuteChangeSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionExecuteChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ExecuteChangeSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['post']>[1]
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
    const mutationDefaults = getPostActionExecuteChangeSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetStackPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetStackPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetStackPolicy', '/#Action=GetStackPolicy', keyArgs] as const
}

export function getActionGetStackPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetStackPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetStackPolicyQueryKey>
  >({
    queryKey: getActionGetStackPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetStackPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetStackPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetStackPolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetStackPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetStackPolicyMutationKey() {
  return ['#Action=GetStackPolicy', '/#Action=GetStackPolicy', 'POST'] as const
}

export function getPostActionGetStackPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetStackPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetStackPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetStackPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetStackPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetStackPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetStackPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetStackPolicy']['post']>[1]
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
    const mutationDefaults = getPostActionGetStackPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetTemplate', '/#Action=GetTemplate', keyArgs] as const
}

export function getActionGetTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetTemplateQueryKey>
  >({
    queryKey: getActionGetTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetTemplateMutationKey() {
  return ['#Action=GetTemplate', '/#Action=GetTemplate', 'POST'] as const
}

export function getPostActionGetTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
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
    const mutationDefaults = getPostActionGetTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionGetTemplateSummaryQueryKey(
  options: Parameters<(typeof client)['#Action=GetTemplateSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetTemplateSummary', '/#Action=GetTemplateSummary', keyArgs] as const
}

export function getActionGetTemplateSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetTemplateSummary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetTemplateSummaryQueryKey>
  >({
    queryKey: getActionGetTemplateSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetTemplateSummary'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionGetTemplateSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetTemplateSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplateSummary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetTemplateSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionGetTemplateSummaryMutationKey() {
  return ['#Action=GetTemplateSummary', '/#Action=GetTemplateSummary', 'POST'] as const
}

export function getPostActionGetTemplateSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetTemplateSummary']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetTemplateSummary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetTemplateSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetTemplateSummary'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionGetTemplateSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetTemplateSummary']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetTemplateSummary']['post']>[1]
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
    const mutationDefaults = getPostActionGetTemplateSummaryMutationOptions<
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

export function getActionImportStacksToStackSetQueryKey(
  options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ImportStacksToStackSet', '/#Action=ImportStacksToStackSet', keyArgs] as const
}

export function getActionImportStacksToStackSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionImportStacksToStackSetQueryKey>
  >({
    queryKey: getActionImportStacksToStackSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ImportStacksToStackSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionImportStacksToStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionImportStacksToStackSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionImportStacksToStackSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionImportStacksToStackSetMutationKey() {
  return ['#Action=ImportStacksToStackSet', '/#Action=ImportStacksToStackSet', 'POST'] as const
}

export function getPostActionImportStacksToStackSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionImportStacksToStackSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ImportStacksToStackSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionImportStacksToStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['post']>[1]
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
    const mutationDefaults = getPostActionImportStacksToStackSetMutationOptions<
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

export function getActionListChangeSetsQueryKey(
  options: Parameters<(typeof client)['#Action=ListChangeSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListChangeSets', '/#Action=ListChangeSets', keyArgs] as const
}

export function getActionListChangeSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListChangeSets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListChangeSetsQueryKey>
  >({
    queryKey: getActionListChangeSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListChangeSets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListChangeSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListChangeSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListChangeSets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListChangeSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListChangeSetsMutationKey() {
  return ['#Action=ListChangeSets', '/#Action=ListChangeSets', 'POST'] as const
}

export function getPostActionListChangeSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListChangeSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListChangeSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListChangeSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListChangeSets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListChangeSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListChangeSets']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListChangeSets']['post']>[1]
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
    const mutationDefaults = getPostActionListChangeSetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListExportsQueryKey(
  options: Parameters<(typeof client)['#Action=ListExports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListExports', '/#Action=ListExports', keyArgs] as const
}

export function getActionListExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListExports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListExportsQueryKey>
  >({
    queryKey: getActionListExportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListExports'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListExports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListExportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListExports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListExportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListExportsMutationKey() {
  return ['#Action=ListExports', '/#Action=ListExports', 'POST'] as const
}

export function getPostActionListExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListExports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListExports']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListExports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListExports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListExports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListExports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListExports']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListExports']['post']>[1]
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
    const mutationDefaults = getPostActionListExportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListImportsQueryKey(
  options: Parameters<(typeof client)['#Action=ListImports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListImports', '/#Action=ListImports', keyArgs] as const
}

export function getActionListImportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListImports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListImportsQueryKey>
  >({
    queryKey: getActionListImportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListImports'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListImports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListImportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListImports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListImportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListImportsMutationKey() {
  return ['#Action=ListImports', '/#Action=ListImports', 'POST'] as const
}

export function getPostActionListImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListImports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListImports']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListImports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListImports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListImports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListImports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListImports']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListImports']['post']>[1]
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
    const mutationDefaults = getPostActionListImportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListStackInstanceResourceDriftsQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListStackInstanceResourceDrifts',
    '/#Action=ListStackInstanceResourceDrifts',
    keyArgs,
  ] as const
}

export function getActionListStackInstanceResourceDriftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackInstanceResourceDriftsQueryKey>
  >({
    queryKey: getActionListStackInstanceResourceDriftsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackInstanceResourceDrifts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackInstanceResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackInstanceResourceDriftsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListStackInstanceResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionListStackInstanceResourceDriftsMutationKey() {
  return [
    '#Action=ListStackInstanceResourceDrifts',
    '/#Action=ListStackInstanceResourceDrifts',
    'POST',
  ] as const
}

export function getPostActionListStackInstanceResourceDriftsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackInstanceResourceDriftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackInstanceResourceDrifts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackInstanceResourceDrifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ListStackInstanceResourceDrifts']['post']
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
    const mutationDefaults = getPostActionListStackInstanceResourceDriftsMutationOptions<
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

export function getActionListStackInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListStackInstances', '/#Action=ListStackInstances', keyArgs] as const
}

export function getActionListStackInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackInstancesQueryKey>
  >({
    queryKey: getActionListStackInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListStackInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListStackInstancesMutationKey() {
  return ['#Action=ListStackInstances', '/#Action=ListStackInstances', 'POST'] as const
}

export function getPostActionListStackInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStackInstances']['post']>[1]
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
    const mutationDefaults = getPostActionListStackInstancesMutationOptions<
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

export function getActionListStackResourcesQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackResources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListStackResources', '/#Action=ListStackResources', keyArgs] as const
}

export function getActionListStackResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackResources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackResourcesQueryKey>
  >({
    queryKey: getActionListStackResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackResources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackResources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListStackResourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListStackResourcesMutationKey() {
  return ['#Action=ListStackResources', '/#Action=ListStackResources', 'POST'] as const
}

export function getPostActionListStackResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackResources']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackResources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackResources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackResources']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStackResources']['post']>[1]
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
    const mutationDefaults = getPostActionListStackResourcesMutationOptions<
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

export function getActionListStackSetOperationResultsQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListStackSetOperationResults',
    '/#Action=ListStackSetOperationResults',
    keyArgs,
  ] as const
}

export function getActionListStackSetOperationResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackSetOperationResultsQueryKey>
  >({
    queryKey: getActionListStackSetOperationResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackSetOperationResults'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackSetOperationResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackSetOperationResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListStackSetOperationResultsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionListStackSetOperationResultsMutationKey() {
  return [
    '#Action=ListStackSetOperationResults',
    '/#Action=ListStackSetOperationResults',
    'POST',
  ] as const
}

export function getPostActionListStackSetOperationResultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackSetOperationResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackSetOperationResults'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackSetOperationResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['post']>[1]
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
    const mutationDefaults = getPostActionListStackSetOperationResultsMutationOptions<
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

export function getActionListStackSetOperationsQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackSetOperations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListStackSetOperations', '/#Action=ListStackSetOperations', keyArgs] as const
}

export function getActionListStackSetOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackSetOperations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackSetOperationsQueryKey>
  >({
    queryKey: getActionListStackSetOperationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackSetOperations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackSetOperations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackSetOperationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListStackSetOperationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionListStackSetOperationsMutationKey() {
  return ['#Action=ListStackSetOperations', '/#Action=ListStackSetOperations', 'POST'] as const
}

export function getPostActionListStackSetOperationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackSetOperations']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackSetOperations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackSetOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackSetOperations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackSetOperations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackSetOperations']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStackSetOperations']['post']>[1]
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
    const mutationDefaults = getPostActionListStackSetOperationsMutationOptions<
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

export function getActionListStackSetsQueryKey(
  options: Parameters<(typeof client)['#Action=ListStackSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListStackSets', '/#Action=ListStackSets', keyArgs] as const
}

export function getActionListStackSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStackSets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStackSetsQueryKey>
  >({
    queryKey: getActionListStackSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStackSets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStackSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStackSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListStackSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListStackSetsMutationKey() {
  return ['#Action=ListStackSets', '/#Action=ListStackSets', 'POST'] as const
}

export function getPostActionListStackSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStackSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStackSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStackSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStackSets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStackSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStackSets']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStackSets']['post']>[1]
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
    const mutationDefaults = getPostActionListStackSetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListStacksQueryKey(
  options: Parameters<(typeof client)['#Action=ListStacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListStacks', '/#Action=ListStacks', keyArgs] as const
}

export function getActionListStacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListStacks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListStacksQueryKey>
  >({
    queryKey: getActionListStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListStacks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListStacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStacks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListStacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListStacksMutationKey() {
  return ['#Action=ListStacks', '/#Action=ListStacks', 'POST'] as const
}

export function getPostActionListStacksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListStacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListStacks']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListStacks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListStacks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListStacks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListStacks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListStacks']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListStacks']['post']>[1]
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
    const mutationDefaults = getPostActionListStacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListTypeRegistrationsQueryKey(
  options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTypeRegistrations', '/#Action=ListTypeRegistrations', keyArgs] as const
}

export function getActionListTypeRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTypeRegistrationsQueryKey>
  >({
    queryKey: getActionListTypeRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTypeRegistrations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListTypeRegistrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListTypeRegistrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListTypeRegistrationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListTypeRegistrationsMutationKey() {
  return ['#Action=ListTypeRegistrations', '/#Action=ListTypeRegistrations', 'POST'] as const
}

export function getPostActionListTypeRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTypeRegistrations']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTypeRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTypeRegistrations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListTypeRegistrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListTypeRegistrations']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['post']>[1]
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
    const mutationDefaults = getPostActionListTypeRegistrationsMutationOptions<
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

export function getActionListTypeVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=ListTypeVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTypeVersions', '/#Action=ListTypeVersions', keyArgs] as const
}

export function getActionListTypeVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTypeVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTypeVersionsQueryKey>
  >({
    queryKey: getActionListTypeVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTypeVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListTypeVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListTypeVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeVersions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListTypeVersionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListTypeVersionsMutationKey() {
  return ['#Action=ListTypeVersions', '/#Action=ListTypeVersions', 'POST'] as const
}

export function getPostActionListTypeVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTypeVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTypeVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTypeVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTypeVersions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListTypeVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListTypeVersions']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListTypeVersions']['post']>[1]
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
    const mutationDefaults = getPostActionListTypeVersionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionListTypesQueryKey(
  options: Parameters<(typeof client)['#Action=ListTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTypes', '/#Action=ListTypes', keyArgs] as const
}

export function getActionListTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=ListTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTypesQueryKey>
  >({
    queryKey: getActionListTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionListTypesMutationKey() {
  return ['#Action=ListTypes', '/#Action=ListTypes', 'POST'] as const
}

export function getPostActionListTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTypes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListTypes']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListTypes']['post']>[1]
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
    const mutationDefaults = getPostActionListTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPublishTypeQueryKey(
  options: Parameters<(typeof client)['#Action=PublishType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PublishType', '/#Action=PublishType', keyArgs] as const
}

export function getActionPublishTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PublishType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPublishTypeQueryKey>
  >({
    queryKey: getActionPublishTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PublishType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPublishType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPublishTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PublishType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPublishTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionPublishTypeMutationKey() {
  return ['#Action=PublishType', '/#Action=PublishType', 'POST'] as const
}

export function getPostActionPublishTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PublishType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PublishType']['post']>[0]
      options: Parameters<(typeof client)['#Action=PublishType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPublishTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PublishType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPublishType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PublishType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PublishType']['post']>[0]
            options: Parameters<(typeof client)['#Action=PublishType']['post']>[1]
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
    const mutationDefaults = getPostActionPublishTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionRecordHandlerProgressQueryKey(
  options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RecordHandlerProgress', '/#Action=RecordHandlerProgress', keyArgs] as const
}

export function getActionRecordHandlerProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRecordHandlerProgressQueryKey>
  >({
    queryKey: getActionRecordHandlerProgressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RecordHandlerProgress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRecordHandlerProgress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRecordHandlerProgressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRecordHandlerProgressQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionRecordHandlerProgressMutationKey() {
  return ['#Action=RecordHandlerProgress', '/#Action=RecordHandlerProgress', 'POST'] as const
}

export function getPostActionRecordHandlerProgressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RecordHandlerProgress']['post']>[0]
      options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRecordHandlerProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RecordHandlerProgress'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRecordHandlerProgress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RecordHandlerProgress']['post']>[0]
            options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['post']>[1]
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
    const mutationDefaults = getPostActionRecordHandlerProgressMutationOptions<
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

export function getActionRegisterPublisherQueryKey(
  options: Parameters<(typeof client)['#Action=RegisterPublisher']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RegisterPublisher', '/#Action=RegisterPublisher', keyArgs] as const
}

export function getActionRegisterPublisherQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RegisterPublisher']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRegisterPublisherQueryKey>
  >({
    queryKey: getActionRegisterPublisherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RegisterPublisher'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRegisterPublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRegisterPublisherQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterPublisher']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRegisterPublisherQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionRegisterPublisherMutationKey() {
  return ['#Action=RegisterPublisher', '/#Action=RegisterPublisher', 'POST'] as const
}

export function getPostActionRegisterPublisherMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RegisterPublisher']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterPublisher']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRegisterPublisherMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RegisterPublisher'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRegisterPublisher<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RegisterPublisher']['post']>[0]
            options: Parameters<(typeof client)['#Action=RegisterPublisher']['post']>[1]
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
    const mutationDefaults = getPostActionRegisterPublisherMutationOptions<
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

export function getActionRegisterTypeQueryKey(
  options: Parameters<(typeof client)['#Action=RegisterType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RegisterType', '/#Action=RegisterType', keyArgs] as const
}

export function getActionRegisterTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RegisterType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRegisterTypeQueryKey>
  >({
    queryKey: getActionRegisterTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RegisterType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRegisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRegisterTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRegisterTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionRegisterTypeMutationKey() {
  return ['#Action=RegisterType', '/#Action=RegisterType', 'POST'] as const
}

export function getPostActionRegisterTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RegisterType']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRegisterTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RegisterType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRegisterType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RegisterType']['post']>[0]
            options: Parameters<(typeof client)['#Action=RegisterType']['post']>[1]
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
    const mutationDefaults = getPostActionRegisterTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionRollbackStackQueryKey(
  options: Parameters<(typeof client)['#Action=RollbackStack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RollbackStack', '/#Action=RollbackStack', keyArgs] as const
}

export function getActionRollbackStackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RollbackStack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRollbackStackQueryKey>
  >({
    queryKey: getActionRollbackStackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RollbackStack'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRollbackStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRollbackStackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RollbackStack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRollbackStackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionRollbackStackMutationKey() {
  return ['#Action=RollbackStack', '/#Action=RollbackStack', 'POST'] as const
}

export function getPostActionRollbackStackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RollbackStack']['post']>[0]
      options: Parameters<(typeof client)['#Action=RollbackStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRollbackStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RollbackStack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRollbackStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RollbackStack']['post']>[0]
            options: Parameters<(typeof client)['#Action=RollbackStack']['post']>[1]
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
    const mutationDefaults = getPostActionRollbackStackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionSetStackPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=SetStackPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetStackPolicy', '/#Action=SetStackPolicy', keyArgs] as const
}

export function getActionSetStackPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetStackPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetStackPolicyQueryKey>
  >({
    queryKey: getActionSetStackPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetStackPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetStackPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetStackPolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetStackPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetStackPolicyMutationKey() {
  return ['#Action=SetStackPolicy', '/#Action=SetStackPolicy', 'POST'] as const
}

export function getPostActionSetStackPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetStackPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetStackPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetStackPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetStackPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetStackPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetStackPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetStackPolicy']['post']>[1]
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
    const mutationDefaults = getPostActionSetStackPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionSetTypeConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetTypeConfiguration', '/#Action=SetTypeConfiguration', keyArgs] as const
}

export function getActionSetTypeConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetTypeConfigurationQueryKey>
  >({
    queryKey: getActionSetTypeConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetTypeConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetTypeConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetTypeConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetTypeConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetTypeConfigurationMutationKey() {
  return ['#Action=SetTypeConfiguration', '/#Action=SetTypeConfiguration', 'POST'] as const
}

export function getPostActionSetTypeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetTypeConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetTypeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetTypeConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetTypeConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetTypeConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['post']>[1]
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
    const mutationDefaults = getPostActionSetTypeConfigurationMutationOptions<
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

export function getActionSetTypeDefaultVersionQueryKey(
  options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetTypeDefaultVersion', '/#Action=SetTypeDefaultVersion', keyArgs] as const
}

export function getActionSetTypeDefaultVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetTypeDefaultVersionQueryKey>
  >({
    queryKey: getActionSetTypeDefaultVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetTypeDefaultVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSetTypeDefaultVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetTypeDefaultVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSetTypeDefaultVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSetTypeDefaultVersionMutationKey() {
  return ['#Action=SetTypeDefaultVersion', '/#Action=SetTypeDefaultVersion', 'POST'] as const
}

export function getPostActionSetTypeDefaultVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetTypeDefaultVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetTypeDefaultVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSetTypeDefaultVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['post']>[1]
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
    const mutationDefaults = getPostActionSetTypeDefaultVersionMutationOptions<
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

export function getActionSignalResourceQueryKey(
  options: Parameters<(typeof client)['#Action=SignalResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SignalResource', '/#Action=SignalResource', keyArgs] as const
}

export function getActionSignalResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SignalResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSignalResourceQueryKey>
  >({
    queryKey: getActionSignalResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SignalResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionSignalResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSignalResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SignalResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSignalResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionSignalResourceMutationKey() {
  return ['#Action=SignalResource', '/#Action=SignalResource', 'POST'] as const
}

export function getPostActionSignalResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SignalResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SignalResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=SignalResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSignalResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SignalResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionSignalResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SignalResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SignalResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=SignalResource']['post']>[1]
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
    const mutationDefaults = getPostActionSignalResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionStopStackSetOperationQueryKey(
  options: Parameters<(typeof client)['#Action=StopStackSetOperation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StopStackSetOperation', '/#Action=StopStackSetOperation', keyArgs] as const
}

export function getActionStopStackSetOperationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StopStackSetOperation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStopStackSetOperationQueryKey>
  >({
    queryKey: getActionStopStackSetOperationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StopStackSetOperation'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStopStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStopStackSetOperationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopStackSetOperation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStopStackSetOperationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionStopStackSetOperationMutationKey() {
  return ['#Action=StopStackSetOperation', '/#Action=StopStackSetOperation', 'POST'] as const
}

export function getPostActionStopStackSetOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StopStackSetOperation']['post']>[0]
      options: Parameters<(typeof client)['#Action=StopStackSetOperation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopStackSetOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StopStackSetOperation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionStopStackSetOperation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StopStackSetOperation']['post']>[0]
            options: Parameters<(typeof client)['#Action=StopStackSetOperation']['post']>[1]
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
    const mutationDefaults = getPostActionStopStackSetOperationMutationOptions<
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

export function getActionTestTypeQueryKey(
  options: Parameters<(typeof client)['#Action=TestType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TestType', '/#Action=TestType', keyArgs] as const
}

export function getActionTestTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=TestType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTestTypeQueryKey>
  >({
    queryKey: getActionTestTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TestType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionTestType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionTestTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionTestTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionTestTypeMutationKey() {
  return ['#Action=TestType', '/#Action=TestType', 'POST'] as const
}

export function getPostActionTestTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TestType']['post']>[0]
      options: Parameters<(typeof client)['#Action=TestType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTestTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TestType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionTestType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TestType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=TestType']['post']>[0]
            options: Parameters<(typeof client)['#Action=TestType']['post']>[1]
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
    const mutationDefaults = getPostActionTestTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionUpdateStackQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateStack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateStack', '/#Action=UpdateStack', keyArgs] as const
}

export function getActionUpdateStackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateStack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateStackQueryKey>
  >({
    queryKey: getActionUpdateStackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateStack'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateStackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUpdateStackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionUpdateStackMutationKey() {
  return ['#Action=UpdateStack', '/#Action=UpdateStack', 'POST'] as const
}

export function getPostActionUpdateStackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateStack']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateStack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateStack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUpdateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateStack']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateStack']['post']>[1]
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
    const mutationDefaults = getPostActionUpdateStackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionUpdateStackInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateStackInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateStackInstances', '/#Action=UpdateStackInstances', keyArgs] as const
}

export function getActionUpdateStackInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateStackInstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateStackInstancesQueryKey>
  >({
    queryKey: getActionUpdateStackInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateStackInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUpdateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateStackInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackInstances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUpdateStackInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionUpdateStackInstancesMutationKey() {
  return ['#Action=UpdateStackInstances', '/#Action=UpdateStackInstances', 'POST'] as const
}

export function getPostActionUpdateStackInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateStackInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateStackInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateStackInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateStackInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUpdateStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateStackInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateStackInstances']['post']>[1]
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
    const mutationDefaults = getPostActionUpdateStackInstancesMutationOptions<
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

export function getActionUpdateStackSetQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateStackSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateStackSet', '/#Action=UpdateStackSet', keyArgs] as const
}

export function getActionUpdateStackSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateStackSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateStackSetQueryKey>
  >({
    queryKey: getActionUpdateStackSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateStackSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUpdateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateStackSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUpdateStackSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionUpdateStackSetMutationKey() {
  return ['#Action=UpdateStackSet', '/#Action=UpdateStackSet', 'POST'] as const
}

export function getPostActionUpdateStackSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateStackSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateStackSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateStackSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateStackSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUpdateStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateStackSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateStackSet']['post']>[1]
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
    const mutationDefaults = getPostActionUpdateStackSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionUpdateTerminationProtectionQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateTerminationProtection',
    '/#Action=UpdateTerminationProtection',
    keyArgs,
  ] as const
}

export function getActionUpdateTerminationProtectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateTerminationProtectionQueryKey>
  >({
    queryKey: getActionUpdateTerminationProtectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateTerminationProtection'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionUpdateTerminationProtection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateTerminationProtectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateTerminationProtectionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionUpdateTerminationProtectionMutationKey() {
  return [
    '#Action=UpdateTerminationProtection',
    '/#Action=UpdateTerminationProtection',
    'POST',
  ] as const
}

export function getPostActionUpdateTerminationProtectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateTerminationProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateTerminationProtection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionUpdateTerminationProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['post']>[1]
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
    const mutationDefaults = getPostActionUpdateTerminationProtectionMutationOptions<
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

export function getActionValidateTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=ValidateTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ValidateTemplate', '/#Action=ValidateTemplate', keyArgs] as const
}

export function getActionValidateTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ValidateTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionValidateTemplateQueryKey>
  >({
    queryKey: getActionValidateTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ValidateTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionValidateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionValidateTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ValidateTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionValidateTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionValidateTemplateMutationKey() {
  return ['#Action=ValidateTemplate', '/#Action=ValidateTemplate', 'POST'] as const
}

export function getPostActionValidateTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ValidateTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=ValidateTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionValidateTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ValidateTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionValidateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ValidateTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=ValidateTemplate']['post']>[1]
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
    const mutationDefaults = getPostActionValidateTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
