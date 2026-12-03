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

export function useActionActivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActivateOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionActivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionActivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActivateOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionActivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionActivateOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionActivateOrganizationsAccessMutationOptions<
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

export function useActionActivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActivateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionActivateTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionActivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ActivateType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActivateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ActivateType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionActivateTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionActivateType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ActivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionActivateTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionBatchDescribeTypeConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchDescribeTypeConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionBatchDescribeTypeConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionBatchDescribeTypeConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchDescribeTypeConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDescribeTypeConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionBatchDescribeTypeConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionBatchDescribeTypeConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=BatchDescribeTypeConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionBatchDescribeTypeConfigurationsMutationOptions<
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

export function useActionCancelUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCancelUpdateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelUpdateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCancelUpdateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCancelUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCancelUpdateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelUpdateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCancelUpdateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCancelUpdateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelUpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCancelUpdateStackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionContinueUpdateRollback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionContinueUpdateRollbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionContinueUpdateRollbackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionContinueUpdateRollback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionContinueUpdateRollbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ContinueUpdateRollback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionContinueUpdateRollbackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionContinueUpdateRollback<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ContinueUpdateRollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionContinueUpdateRollbackMutationOptions<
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

export function useActionCreateChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCreateChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateChangeSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCreateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateStackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCreateStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateStackInstancesMutationOptions<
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

export function useActionCreateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCreateStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateStackSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeactivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeactivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeactivateOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeactivateOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDeactivateOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeactivateOrganizationsAccessMutationOptions<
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

export function useActionDeactivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeactivateTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeactivateType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeactivateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeactivateType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeactivateTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeactivateType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeactivateType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeactivateTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeleteChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteChangeSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeleteStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteStackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeleteStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteStackInstancesMutationOptions<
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

export function useActionDeleteStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeleteStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteStackSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeregisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeregisterTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeregisterTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeregisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeregisterTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeregisterTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeregisterType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeregisterTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeAccountLimitsMutationOptions<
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

export function useActionDescribeChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeChangeSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeChangeSetHooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeChangeSetHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeChangeSetHooksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeChangeSetHooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeChangeSetHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeChangeSetHooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeChangeSetHooksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeChangeSetHooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeChangeSetHooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeChangeSetHooksMutationOptions<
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

export function useActionDescribeOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeOrganizationsAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeOrganizationsAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrganizationsAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeOrganizationsAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeOrganizationsAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrganizationsAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeOrganizationsAccessMutationOptions<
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

export function useActionDescribePublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePublisherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePublisher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribePublisherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribePublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePublisherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePublisher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribePublisherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribePublisher<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribePublisherMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeStackDriftDetectionStatus<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackDriftDetectionStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackDriftDetectionStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackDriftDetectionStatus<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackDriftDetectionStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackDriftDetectionStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackDriftDetectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=DescribeStackDriftDetectionStatus']['post']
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
  const mutationDefaults = getPostActionDescribeStackDriftDetectionStatusMutationOptions<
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

export function useActionDescribeStackEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeStackEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeStackEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeStackEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackEventsMutationOptions<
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

export function useActionDescribeStackInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackInstanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackInstanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackInstanceMutationOptions<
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

export function useActionDescribeStackResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackResourceMutationOptions<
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

export function useActionDescribeStackResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourceDriftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourceDriftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResourceDrifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackResourceDrifts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResourceDrifts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackResourceDriftsMutationOptions<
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

export function useActionDescribeStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackResourcesMutationOptions<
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

export function useActionDescribeStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackSetOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeStackSetOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStackSetOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStackSetOperation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeStackSetOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeStackSetOperation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStackSetOperationMutationOptions<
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

export function useActionDescribeStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeStacks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeTypeRegistration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTypeRegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeTypeRegistrationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeTypeRegistration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTypeRegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTypeRegistration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeTypeRegistrationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeTypeRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTypeRegistration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTypeRegistrationMutationOptions<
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

export function useActionDetectStackDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDetectStackDriftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDetectStackDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDetectStackDriftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDetectStackDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetectStackDriftMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDetectStackResourceDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackResourceDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDetectStackResourceDriftQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDetectStackResourceDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackResourceDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackResourceDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDetectStackResourceDriftQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDetectStackResourceDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackResourceDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetectStackResourceDriftMutationOptions<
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

export function useActionDetectStackSetDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackSetDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDetectStackSetDriftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDetectStackSetDrift<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetectStackSetDriftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetectStackSetDrift']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDetectStackSetDriftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDetectStackSetDrift<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetectStackSetDrift']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetectStackSetDriftMutationOptions<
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

export function useActionEstimateTemplateCost<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEstimateTemplateCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionEstimateTemplateCostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionEstimateTemplateCost<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEstimateTemplateCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EstimateTemplateCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionEstimateTemplateCostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionEstimateTemplateCost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EstimateTemplateCost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionEstimateTemplateCostMutationOptions<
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

export function useActionExecuteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionExecuteChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionExecuteChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionExecuteChangeSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionExecuteChangeSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ExecuteChangeSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionExecuteChangeSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionExecuteChangeSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ExecuteChangeSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionExecuteChangeSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionGetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetStackPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetStackPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetStackPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetStackPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetStackPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetStackPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionGetStackPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetStackPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionGetTemplateSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplateSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetTemplateSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetTemplateSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplateSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetTemplateSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionGetTemplateSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplateSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetTemplateSummaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionImportStacksToStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionImportStacksToStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionImportStacksToStackSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionImportStacksToStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionImportStacksToStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ImportStacksToStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionImportStacksToStackSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionImportStacksToStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ImportStacksToStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionImportStacksToStackSetMutationOptions<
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

export function useActionListChangeSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListChangeSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListChangeSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListChangeSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListChangeSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListChangeSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListChangeSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListChangeSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListChangeSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListChangeSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListChangeSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListExports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListExports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListExports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListExports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListExports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListExports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListExports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListImports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListImports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListImports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListImports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListImports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListImports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListImports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListStackInstanceResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackInstanceResourceDriftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListStackInstanceResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListStackInstanceResourceDrifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackInstanceResourceDriftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstanceResourceDrifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListStackInstanceResourceDriftsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionListStackInstanceResourceDrifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListStackInstanceResourceDrifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackInstanceResourceDriftsMutationOptions<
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

export function useActionListStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListStackResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListStackResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListStackResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListStackResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListStackSetOperationResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetOperationResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListStackSetOperationResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListStackSetOperationResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetOperationResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperationResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListStackSetOperationResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionListStackSetOperationResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperationResults']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackSetOperationResultsMutationOptions<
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

export function useActionListStackSetOperations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListStackSetOperationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListStackSetOperations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSetOperations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListStackSetOperationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionListStackSetOperations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSetOperations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackSetOperationsMutationOptions<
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

export function useActionListStackSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListStackSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListStackSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStackSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStackSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListStackSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListStackSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStackSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStackSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListStacks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListStacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListTypeRegistrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypeRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListTypeRegistrationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListTypeRegistrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypeRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeRegistrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListTypeRegistrationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionListTypeRegistrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeRegistrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTypeRegistrationsMutationOptions<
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

export function useActionListTypeVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypeVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTypeVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTypeVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypeVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypeVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTypeVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListTypeVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypeVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTypeVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionListTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionListTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionPublishType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PublishType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPublishTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPublishType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PublishType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PublishType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPublishTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionPublishType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPublishTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionRecordHandlerProgress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRecordHandlerProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRecordHandlerProgressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRecordHandlerProgress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRecordHandlerProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RecordHandlerProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRecordHandlerProgressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionRecordHandlerProgress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RecordHandlerProgress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRecordHandlerProgressMutationOptions<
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

export function useActionRegisterPublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterPublisherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterPublisher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRegisterPublisherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRegisterPublisher<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterPublisherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterPublisher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRegisterPublisherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionRegisterPublisher<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterPublisher']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRegisterPublisherMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionRegisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRegisterTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRegisterType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRegisterTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionRegisterType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRegisterTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionRollbackStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRollbackStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RollbackStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRollbackStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRollbackStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRollbackStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RollbackStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRollbackStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionRollbackStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RollbackStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRollbackStackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionSetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetStackPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetStackPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetStackPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetStackPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetStackPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetStackPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetStackPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionSetStackPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetStackPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetStackPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionSetTypeConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTypeConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetTypeConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetTypeConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTypeConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetTypeConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionSetTypeConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetTypeConfigurationMutationOptions<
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

export function useActionSetTypeDefaultVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTypeDefaultVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetTypeDefaultVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetTypeDefaultVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTypeDefaultVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTypeDefaultVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetTypeDefaultVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionSetTypeDefaultVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTypeDefaultVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetTypeDefaultVersionMutationOptions<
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

export function useActionSignalResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSignalResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SignalResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSignalResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSignalResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SignalResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSignalResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SignalResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSignalResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionSignalResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SignalResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSignalResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionStopStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionStopStackSetOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopStackSetOperation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionStopStackSetOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionStopStackSetOperation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionStopStackSetOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopStackSetOperation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionStopStackSetOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionStopStackSetOperation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopStackSetOperation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionStopStackSetOperationMutationOptions<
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

export function useActionTestType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTestTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTestTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTestType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TestType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTestTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTestTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionTestType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=TestType']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTestTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateStack<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateStackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionUpdateStack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateStackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionUpdateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateStackInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateStackInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionUpdateStackInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateStackInstancesMutationOptions<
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

export function useActionUpdateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateStackSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateStackSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateStackSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateStackSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionUpdateStackSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateStackSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateStackSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionUpdateTerminationProtection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTerminationProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateTerminationProtectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateTerminationProtection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTerminationProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTerminationProtection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateTerminationProtectionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionUpdateTerminationProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTerminationProtection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateTerminationProtectionMutationOptions<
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

export function useActionValidateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionValidateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ValidateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionValidateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionValidateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionValidateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ValidateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionValidateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionValidateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionValidateTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
