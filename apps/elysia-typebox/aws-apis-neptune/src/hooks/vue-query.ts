import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getActionAddRoleToDBClusterKey() {
  return ['#Action=AddRoleToDBCluster'] as const
}

export function getActionAddSourceIdentifierToSubscriptionKey() {
  return ['#Action=AddSourceIdentifierToSubscription'] as const
}

export function getActionAddTagsToResourceKey() {
  return ['#Action=AddTagsToResource'] as const
}

export function getActionApplyPendingMaintenanceActionKey() {
  return ['#Action=ApplyPendingMaintenanceAction'] as const
}

export function getActionCopyDBClusterParameterGroupKey() {
  return ['#Action=CopyDBClusterParameterGroup'] as const
}

export function getActionCopyDBClusterSnapshotKey() {
  return ['#Action=CopyDBClusterSnapshot'] as const
}

export function getActionCopyDBParameterGroupKey() {
  return ['#Action=CopyDBParameterGroup'] as const
}

export function getActionCreateDBClusterKey() {
  return ['#Action=CreateDBCluster'] as const
}

export function getActionCreateDBClusterEndpointKey() {
  return ['#Action=CreateDBClusterEndpoint'] as const
}

export function getActionCreateDBClusterParameterGroupKey() {
  return ['#Action=CreateDBClusterParameterGroup'] as const
}

export function getActionCreateDBClusterSnapshotKey() {
  return ['#Action=CreateDBClusterSnapshot'] as const
}

export function getActionCreateDBInstanceKey() {
  return ['#Action=CreateDBInstance'] as const
}

export function getActionCreateDBParameterGroupKey() {
  return ['#Action=CreateDBParameterGroup'] as const
}

export function getActionCreateDBSubnetGroupKey() {
  return ['#Action=CreateDBSubnetGroup'] as const
}

export function getActionCreateEventSubscriptionKey() {
  return ['#Action=CreateEventSubscription'] as const
}

export function getActionCreateGlobalClusterKey() {
  return ['#Action=CreateGlobalCluster'] as const
}

export function getActionDeleteDBClusterKey() {
  return ['#Action=DeleteDBCluster'] as const
}

export function getActionDeleteDBClusterEndpointKey() {
  return ['#Action=DeleteDBClusterEndpoint'] as const
}

export function getActionDeleteDBClusterParameterGroupKey() {
  return ['#Action=DeleteDBClusterParameterGroup'] as const
}

export function getActionDeleteDBClusterSnapshotKey() {
  return ['#Action=DeleteDBClusterSnapshot'] as const
}

export function getActionDeleteDBInstanceKey() {
  return ['#Action=DeleteDBInstance'] as const
}

export function getActionDeleteDBParameterGroupKey() {
  return ['#Action=DeleteDBParameterGroup'] as const
}

export function getActionDeleteDBSubnetGroupKey() {
  return ['#Action=DeleteDBSubnetGroup'] as const
}

export function getActionDeleteEventSubscriptionKey() {
  return ['#Action=DeleteEventSubscription'] as const
}

export function getActionDeleteGlobalClusterKey() {
  return ['#Action=DeleteGlobalCluster'] as const
}

export function getActionDescribeDBClusterEndpointsKey() {
  return ['#Action=DescribeDBClusterEndpoints'] as const
}

export function getActionDescribeDBClusterParameterGroupsKey() {
  return ['#Action=DescribeDBClusterParameterGroups'] as const
}

export function getActionDescribeDBClusterParametersKey() {
  return ['#Action=DescribeDBClusterParameters'] as const
}

export function getActionDescribeDBClusterSnapshotAttributesKey() {
  return ['#Action=DescribeDBClusterSnapshotAttributes'] as const
}

export function getActionDescribeDBClusterSnapshotsKey() {
  return ['#Action=DescribeDBClusterSnapshots'] as const
}

export function getActionDescribeDBClustersKey() {
  return ['#Action=DescribeDBClusters'] as const
}

export function getActionDescribeDBEngineVersionsKey() {
  return ['#Action=DescribeDBEngineVersions'] as const
}

export function getActionDescribeDBInstancesKey() {
  return ['#Action=DescribeDBInstances'] as const
}

export function getActionDescribeDBParameterGroupsKey() {
  return ['#Action=DescribeDBParameterGroups'] as const
}

export function getActionDescribeDBParametersKey() {
  return ['#Action=DescribeDBParameters'] as const
}

export function getActionDescribeDBSubnetGroupsKey() {
  return ['#Action=DescribeDBSubnetGroups'] as const
}

export function getActionDescribeEngineDefaultClusterParametersKey() {
  return ['#Action=DescribeEngineDefaultClusterParameters'] as const
}

export function getActionDescribeEngineDefaultParametersKey() {
  return ['#Action=DescribeEngineDefaultParameters'] as const
}

export function getActionDescribeEventCategoriesKey() {
  return ['#Action=DescribeEventCategories'] as const
}

export function getActionDescribeEventSubscriptionsKey() {
  return ['#Action=DescribeEventSubscriptions'] as const
}

export function getActionDescribeEventsKey() {
  return ['#Action=DescribeEvents'] as const
}

export function getActionDescribeGlobalClustersKey() {
  return ['#Action=DescribeGlobalClusters'] as const
}

export function getActionDescribeOrderableDBInstanceOptionsKey() {
  return ['#Action=DescribeOrderableDBInstanceOptions'] as const
}

export function getActionDescribePendingMaintenanceActionsKey() {
  return ['#Action=DescribePendingMaintenanceActions'] as const
}

export function getActionDescribeValidDBInstanceModificationsKey() {
  return ['#Action=DescribeValidDBInstanceModifications'] as const
}

export function getActionFailoverDBClusterKey() {
  return ['#Action=FailoverDBCluster'] as const
}

export function getActionFailoverGlobalClusterKey() {
  return ['#Action=FailoverGlobalCluster'] as const
}

export function getActionListTagsForResourceKey() {
  return ['#Action=ListTagsForResource'] as const
}

export function getActionModifyDBClusterKey() {
  return ['#Action=ModifyDBCluster'] as const
}

export function getActionModifyDBClusterEndpointKey() {
  return ['#Action=ModifyDBClusterEndpoint'] as const
}

export function getActionModifyDBClusterParameterGroupKey() {
  return ['#Action=ModifyDBClusterParameterGroup'] as const
}

export function getActionModifyDBClusterSnapshotAttributeKey() {
  return ['#Action=ModifyDBClusterSnapshotAttribute'] as const
}

export function getActionModifyDBInstanceKey() {
  return ['#Action=ModifyDBInstance'] as const
}

export function getActionModifyDBParameterGroupKey() {
  return ['#Action=ModifyDBParameterGroup'] as const
}

export function getActionModifyDBSubnetGroupKey() {
  return ['#Action=ModifyDBSubnetGroup'] as const
}

export function getActionModifyEventSubscriptionKey() {
  return ['#Action=ModifyEventSubscription'] as const
}

export function getActionModifyGlobalClusterKey() {
  return ['#Action=ModifyGlobalCluster'] as const
}

export function getActionPromoteReadReplicaDBClusterKey() {
  return ['#Action=PromoteReadReplicaDBCluster'] as const
}

export function getActionRebootDBInstanceKey() {
  return ['#Action=RebootDBInstance'] as const
}

export function getActionRemoveFromGlobalClusterKey() {
  return ['#Action=RemoveFromGlobalCluster'] as const
}

export function getActionRemoveRoleFromDBClusterKey() {
  return ['#Action=RemoveRoleFromDBCluster'] as const
}

export function getActionRemoveSourceIdentifierFromSubscriptionKey() {
  return ['#Action=RemoveSourceIdentifierFromSubscription'] as const
}

export function getActionRemoveTagsFromResourceKey() {
  return ['#Action=RemoveTagsFromResource'] as const
}

export function getActionResetDBClusterParameterGroupKey() {
  return ['#Action=ResetDBClusterParameterGroup'] as const
}

export function getActionResetDBParameterGroupKey() {
  return ['#Action=ResetDBParameterGroup'] as const
}

export function getActionRestoreDBClusterFromSnapshotKey() {
  return ['#Action=RestoreDBClusterFromSnapshot'] as const
}

export function getActionRestoreDBClusterToPointInTimeKey() {
  return ['#Action=RestoreDBClusterToPointInTime'] as const
}

export function getActionStartDBClusterKey() {
  return ['#Action=StartDBCluster'] as const
}

export function getActionStopDBClusterKey() {
  return ['#Action=StopDBCluster'] as const
}

export function getActionAddRoleToDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddRoleToDBCluster', '/#Action=AddRoleToDBCluster', keyArgs] as const
}

export function getActionAddRoleToDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionAddRoleToDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddRoleToDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionAddRoleToDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddRoleToDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAddRoleToDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddRoleToDBCluster'].get({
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

export function getPostActionAddRoleToDBClusterMutationKey() {
  return ['#Action=AddRoleToDBCluster', '/#Action=AddRoleToDBCluster', 'POST'] as const
}

export function getPostActionAddRoleToDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddRoleToDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddRoleToDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddRoleToDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddRoleToDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionAddRoleToDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAddSourceIdentifierToSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AddSourceIdentifierToSubscription',
    '/#Action=AddSourceIdentifierToSubscription',
    keyArgs,
  ] as const
}

export function getActionAddSourceIdentifierToSubscriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>[0],
) {
  return {
    queryKey: getActionAddSourceIdentifierToSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddSourceIdentifierToSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionAddSourceIdentifierToSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddSourceIdentifierToSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddSourceIdentifierToSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAddSourceIdentifierToSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddSourceIdentifierToSubscription'].get({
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

export function getPostActionAddSourceIdentifierToSubscriptionMutationKey() {
  return [
    '#Action=AddSourceIdentifierToSubscription',
    '/#Action=AddSourceIdentifierToSubscription',
    'POST',
  ] as const
}

export function getPostActionAddSourceIdentifierToSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddSourceIdentifierToSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddSourceIdentifierToSubscription'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddSourceIdentifierToSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=AddSourceIdentifierToSubscription']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=AddSourceIdentifierToSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=AddSourceIdentifierToSubscription']['post']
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
  const mutationDefaults = getPostActionAddSourceIdentifierToSubscriptionMutationOptions<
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

export function getActionAddTagsToResourceQueryKey(
  options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddTagsToResource', '/#Action=AddTagsToResource', keyArgs] as const
}

export function getActionAddTagsToResourceQueryOptions(
  options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0],
) {
  return {
    queryKey: getActionAddTagsToResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddTagsToResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionAddTagsToResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddTagsToResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAddTagsToResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddTagsToResource'].get({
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

export function getPostActionAddTagsToResourceMutationKey() {
  return ['#Action=AddTagsToResource', '/#Action=AddTagsToResource', 'POST'] as const
}

export function getPostActionAddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddTagsToResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddTagsToResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddTagsToResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddTagsToResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AddTagsToResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddTagsToResource']['post']>[1]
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
  const mutationDefaults = getPostActionAddTagsToResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionApplyPendingMaintenanceActionQueryKey(
  options: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ApplyPendingMaintenanceAction',
    '/#Action=ApplyPendingMaintenanceAction',
    keyArgs,
  ] as const
}

export function getActionApplyPendingMaintenanceActionQueryOptions(
  options: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>[0],
) {
  return {
    queryKey: getActionApplyPendingMaintenanceActionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ApplyPendingMaintenanceAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionApplyPendingMaintenanceAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionApplyPendingMaintenanceActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionApplyPendingMaintenanceActionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ApplyPendingMaintenanceAction'].get({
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

export function getPostActionApplyPendingMaintenanceActionMutationKey() {
  return [
    '#Action=ApplyPendingMaintenanceAction',
    '/#Action=ApplyPendingMaintenanceAction',
    'POST',
  ] as const
}

export function getPostActionApplyPendingMaintenanceActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionApplyPendingMaintenanceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ApplyPendingMaintenanceAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionApplyPendingMaintenanceAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=ApplyPendingMaintenanceAction']['post']>[1]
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
  const mutationDefaults = getPostActionApplyPendingMaintenanceActionMutationOptions<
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

export function getActionCopyDBClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CopyDBClusterParameterGroup',
    '/#Action=CopyDBClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionCopyDBClusterParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionCopyDBClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CopyDBClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCopyDBClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCopyDBClusterParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCopyDBClusterParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CopyDBClusterParameterGroup'].get({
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

export function getPostActionCopyDBClusterParameterGroupMutationKey() {
  return [
    '#Action=CopyDBClusterParameterGroup',
    '/#Action=CopyDBClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionCopyDBClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyDBClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyDBClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyDBClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyDBClusterParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCopyDBClusterParameterGroupMutationOptions<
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

export function getActionCopyDBClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyDBClusterSnapshot', '/#Action=CopyDBClusterSnapshot', keyArgs] as const
}

export function getActionCopyDBClusterSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionCopyDBClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CopyDBClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCopyDBClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCopyDBClusterSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCopyDBClusterSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CopyDBClusterSnapshot'].get({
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

export function getPostActionCopyDBClusterSnapshotMutationKey() {
  return ['#Action=CopyDBClusterSnapshot', '/#Action=CopyDBClusterSnapshot', 'POST'] as const
}

export function getPostActionCopyDBClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyDBClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyDBClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyDBClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyDBClusterSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionCopyDBClusterSnapshotMutationOptions<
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

export function getActionCopyDBParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyDBParameterGroup', '/#Action=CopyDBParameterGroup', keyArgs] as const
}

export function getActionCopyDBParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionCopyDBParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CopyDBParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCopyDBParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCopyDBParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCopyDBParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CopyDBParameterGroup'].get({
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

export function getPostActionCopyDBParameterGroupMutationKey() {
  return ['#Action=CopyDBParameterGroup', '/#Action=CopyDBParameterGroup', 'POST'] as const
}

export function getPostActionCopyDBParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyDBParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyDBParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyDBParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyDBParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCopyDBParameterGroupMutationOptions<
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

export function getActionCreateDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBCluster', '/#Action=CreateDBCluster', keyArgs] as const
}

export function getActionCreateDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBCluster'].get({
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

export function getPostActionCreateDBClusterMutationKey() {
  return ['#Action=CreateDBCluster', '/#Action=CreateDBCluster', 'POST'] as const
}

export function getPostActionCreateDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateDBClusterEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBClusterEndpoint', '/#Action=CreateDBClusterEndpoint', keyArgs] as const
}

export function getActionCreateDBClusterEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBClusterEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBClusterEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBClusterEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBClusterEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBClusterEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBClusterEndpoint'].get({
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

export function getPostActionCreateDBClusterEndpointMutationKey() {
  return ['#Action=CreateDBClusterEndpoint', '/#Action=CreateDBClusterEndpoint', 'POST'] as const
}

export function getPostActionCreateDBClusterEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBClusterEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBClusterEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBClusterEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBClusterEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBClusterEndpointMutationOptions<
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

export function getActionCreateDBClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateDBClusterParameterGroup',
    '/#Action=CreateDBClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionCreateDBClusterParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBClusterParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBClusterParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBClusterParameterGroup'].get({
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

export function getPostActionCreateDBClusterParameterGroupMutationKey() {
  return [
    '#Action=CreateDBClusterParameterGroup',
    '/#Action=CreateDBClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionCreateDBClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBClusterParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBClusterParameterGroupMutationOptions<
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

export function getActionCreateDBClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBClusterSnapshot', '/#Action=CreateDBClusterSnapshot', keyArgs] as const
}

export function getActionCreateDBClusterSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBClusterSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBClusterSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBClusterSnapshot'].get({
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

export function getPostActionCreateDBClusterSnapshotMutationKey() {
  return ['#Action=CreateDBClusterSnapshot', '/#Action=CreateDBClusterSnapshot', 'POST'] as const
}

export function getPostActionCreateDBClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBClusterSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBClusterSnapshotMutationOptions<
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

export function getActionCreateDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBInstance', '/#Action=CreateDBInstance', keyArgs] as const
}

export function getActionCreateDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBInstance'].get({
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

export function getPostActionCreateDBInstanceMutationKey() {
  return ['#Action=CreateDBInstance', '/#Action=CreateDBInstance', 'POST'] as const
}

export function getPostActionCreateDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateDBParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBParameterGroup', '/#Action=CreateDBParameterGroup', keyArgs] as const
}

export function getActionCreateDBParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBParameterGroup'].get({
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

export function getPostActionCreateDBParameterGroupMutationKey() {
  return ['#Action=CreateDBParameterGroup', '/#Action=CreateDBParameterGroup', 'POST'] as const
}

export function getPostActionCreateDBParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBParameterGroupMutationOptions<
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

export function getActionCreateDBSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBSubnetGroup', '/#Action=CreateDBSubnetGroup', keyArgs] as const
}

export function getActionCreateDBSubnetGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBSubnetGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBSubnetGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBSubnetGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBSubnetGroup'].get({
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

export function getPostActionCreateDBSubnetGroupMutationKey() {
  return ['#Action=CreateDBSubnetGroup', '/#Action=CreateDBSubnetGroup', 'POST'] as const
}

export function getPostActionCreateDBSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBSubnetGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBSubnetGroupMutationOptions<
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

export function getActionCreateEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', keyArgs] as const
}

export function getActionCreateEventSubscriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0],
) {
  return {
    queryKey: getActionCreateEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateEventSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateEventSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateEventSubscription'].get({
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

export function getPostActionCreateEventSubscriptionMutationKey() {
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', 'POST'] as const
}

export function getPostActionCreateEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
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
  const mutationDefaults = getPostActionCreateEventSubscriptionMutationOptions<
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

export function getActionCreateGlobalClusterQueryKey(
  options: Parameters<(typeof client)['#Action=CreateGlobalCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateGlobalCluster', '/#Action=CreateGlobalCluster', keyArgs] as const
}

export function getActionCreateGlobalClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateGlobalCluster']['get']>[0],
) {
  return {
    queryKey: getActionCreateGlobalClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateGlobalCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateGlobalCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateGlobalClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateGlobalCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateGlobalClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateGlobalCluster'].get({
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

export function getPostActionCreateGlobalClusterMutationKey() {
  return ['#Action=CreateGlobalCluster', '/#Action=CreateGlobalCluster', 'POST'] as const
}

export function getPostActionCreateGlobalClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateGlobalCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateGlobalCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateGlobalClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateGlobalCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateGlobalCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGlobalCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateGlobalCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateGlobalCluster']['post']>[1]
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
  const mutationDefaults = getPostActionCreateGlobalClusterMutationOptions<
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

export function getActionDeleteDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBCluster', '/#Action=DeleteDBCluster', keyArgs] as const
}

export function getActionDeleteDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBCluster'].get({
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

export function getPostActionDeleteDBClusterMutationKey() {
  return ['#Action=DeleteDBCluster', '/#Action=DeleteDBCluster', 'POST'] as const
}

export function getPostActionDeleteDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteDBClusterEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBClusterEndpoint', '/#Action=DeleteDBClusterEndpoint', keyArgs] as const
}

export function getActionDeleteDBClusterEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBClusterEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBClusterEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBClusterEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBClusterEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBClusterEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBClusterEndpoint'].get({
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

export function getPostActionDeleteDBClusterEndpointMutationKey() {
  return ['#Action=DeleteDBClusterEndpoint', '/#Action=DeleteDBClusterEndpoint', 'POST'] as const
}

export function getPostActionDeleteDBClusterEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBClusterEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBClusterEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBClusterEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBClusterEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBClusterEndpointMutationOptions<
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

export function getActionDeleteDBClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteDBClusterParameterGroup',
    '/#Action=DeleteDBClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionDeleteDBClusterParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBClusterParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBClusterParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBClusterParameterGroup'].get({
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

export function getPostActionDeleteDBClusterParameterGroupMutationKey() {
  return [
    '#Action=DeleteDBClusterParameterGroup',
    '/#Action=DeleteDBClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionDeleteDBClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBClusterParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBClusterParameterGroupMutationOptions<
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

export function getActionDeleteDBClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBClusterSnapshot', '/#Action=DeleteDBClusterSnapshot', keyArgs] as const
}

export function getActionDeleteDBClusterSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBClusterSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBClusterSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBClusterSnapshot'].get({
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

export function getPostActionDeleteDBClusterSnapshotMutationKey() {
  return ['#Action=DeleteDBClusterSnapshot', '/#Action=DeleteDBClusterSnapshot', 'POST'] as const
}

export function getPostActionDeleteDBClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBClusterSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBClusterSnapshotMutationOptions<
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

export function getActionDeleteDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBInstance', '/#Action=DeleteDBInstance', keyArgs] as const
}

export function getActionDeleteDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBInstance'].get({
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

export function getPostActionDeleteDBInstanceMutationKey() {
  return ['#Action=DeleteDBInstance', '/#Action=DeleteDBInstance', 'POST'] as const
}

export function getPostActionDeleteDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteDBParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBParameterGroup', '/#Action=DeleteDBParameterGroup', keyArgs] as const
}

export function getActionDeleteDBParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBParameterGroup'].get({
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

export function getPostActionDeleteDBParameterGroupMutationKey() {
  return ['#Action=DeleteDBParameterGroup', '/#Action=DeleteDBParameterGroup', 'POST'] as const
}

export function getPostActionDeleteDBParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBParameterGroupMutationOptions<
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

export function getActionDeleteDBSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBSubnetGroup', '/#Action=DeleteDBSubnetGroup', keyArgs] as const
}

export function getActionDeleteDBSubnetGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBSubnetGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBSubnetGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBSubnetGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBSubnetGroup'].get({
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

export function getPostActionDeleteDBSubnetGroupMutationKey() {
  return ['#Action=DeleteDBSubnetGroup', '/#Action=DeleteDBSubnetGroup', 'POST'] as const
}

export function getPostActionDeleteDBSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBSubnetGroup']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBSubnetGroupMutationOptions<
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

export function getActionDeleteEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', keyArgs] as const
}

export function getActionDeleteEventSubscriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0],
) {
  return {
    queryKey: getActionDeleteEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteEventSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteEventSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteEventSubscription'].get({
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

export function getPostActionDeleteEventSubscriptionMutationKey() {
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', 'POST'] as const
}

export function getPostActionDeleteEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteEventSubscriptionMutationOptions<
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

export function getActionDeleteGlobalClusterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteGlobalCluster', '/#Action=DeleteGlobalCluster', keyArgs] as const
}

export function getActionDeleteGlobalClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['get']>[0],
) {
  return {
    queryKey: getActionDeleteGlobalClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteGlobalCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteGlobalCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteGlobalClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteGlobalClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteGlobalCluster'].get({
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

export function getPostActionDeleteGlobalClusterMutationKey() {
  return ['#Action=DeleteGlobalCluster', '/#Action=DeleteGlobalCluster', 'POST'] as const
}

export function getPostActionDeleteGlobalClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteGlobalClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteGlobalCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteGlobalCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteGlobalCluster']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteGlobalClusterMutationOptions<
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

export function getActionDescribeDBClusterEndpointsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterEndpoints',
    '/#Action=DescribeDBClusterEndpoints',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterEndpointsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterEndpoints'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterEndpoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterEndpoints'].get({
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

export function getPostActionDescribeDBClusterEndpointsMutationKey() {
  return [
    '#Action=DescribeDBClusterEndpoints',
    '/#Action=DescribeDBClusterEndpoints',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterEndpoints'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBClusterEndpoints']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBClusterEndpointsMutationOptions<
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

export function getActionDescribeDBClusterParameterGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterParameterGroups',
    '/#Action=DescribeDBClusterParameterGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterParameterGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterParameterGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterParameterGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterParameterGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterParameterGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterParameterGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterParameterGroups'].get({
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

export function getPostActionDescribeDBClusterParameterGroupsMutationKey() {
  return [
    '#Action=DescribeDBClusterParameterGroups',
    '/#Action=DescribeDBClusterParameterGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterParameterGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterParameterGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterParameterGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterParameterGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusterParameterGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeDBClusterParameterGroups']['post']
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
  const mutationDefaults = getPostActionDescribeDBClusterParameterGroupsMutationOptions<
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

export function getActionDescribeDBClusterParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterParameters',
    '/#Action=DescribeDBClusterParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterParametersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterParametersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterParametersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterParameters'].get({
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

export function getPostActionDescribeDBClusterParametersMutationKey() {
  return [
    '#Action=DescribeDBClusterParameters',
    '/#Action=DescribeDBClusterParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterParameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBClusterParameters']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBClusterParametersMutationOptions<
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

export function getActionDescribeDBClusterSnapshotAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterSnapshotAttributes',
    '/#Action=DescribeDBClusterSnapshotAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterSnapshotAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterSnapshotAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterSnapshotAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterSnapshotAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterSnapshotAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterSnapshotAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterSnapshotAttributes'].get({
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

export function getPostActionDescribeDBClusterSnapshotAttributesMutationKey() {
  return [
    '#Action=DescribeDBClusterSnapshotAttributes',
    '/#Action=DescribeDBClusterSnapshotAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterSnapshotAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterSnapshotAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterSnapshotAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterSnapshotAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeDBClusterSnapshotAttributes']['post']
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
  const mutationDefaults = getPostActionDescribeDBClusterSnapshotAttributesMutationOptions<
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

export function getActionDescribeDBClusterSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterSnapshots',
    '/#Action=DescribeDBClusterSnapshots',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterSnapshotsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterSnapshots'].get({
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

export function getPostActionDescribeDBClusterSnapshotsMutationKey() {
  return [
    '#Action=DescribeDBClusterSnapshots',
    '/#Action=DescribeDBClusterSnapshots',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterSnapshots'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBClusterSnapshots']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBClusterSnapshotsMutationOptions<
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

export function getActionDescribeDBClustersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBClusters', '/#Action=DescribeDBClusters', keyArgs] as const
}

export function getActionDescribeDBClustersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClustersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClustersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusters'].get({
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

export function getPostActionDescribeDBClustersMutationKey() {
  return ['#Action=DescribeDBClusters', '/#Action=DescribeDBClusters', 'POST'] as const
}

export function getPostActionDescribeDBClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBClusters']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBClustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDBEngineVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBEngineVersions', '/#Action=DescribeDBEngineVersions', keyArgs] as const
}

export function getActionDescribeDBEngineVersionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBEngineVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBEngineVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBEngineVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBEngineVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBEngineVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBEngineVersions'].get({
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

export function getPostActionDescribeDBEngineVersionsMutationKey() {
  return ['#Action=DescribeDBEngineVersions', '/#Action=DescribeDBEngineVersions', 'POST'] as const
}

export function getPostActionDescribeDBEngineVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBEngineVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBEngineVersions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBEngineVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBEngineVersions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBEngineVersions']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBEngineVersionsMutationOptions<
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

export function getActionDescribeDBInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBInstances', '/#Action=DescribeDBInstances', keyArgs] as const
}

export function getActionDescribeDBInstancesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBInstances']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBInstances'].get({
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

export function getPostActionDescribeDBInstancesMutationKey() {
  return ['#Action=DescribeDBInstances', '/#Action=DescribeDBInstances', 'POST'] as const
}

export function getPostActionDescribeDBInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBInstances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBInstances']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBInstancesMutationOptions<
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

export function getActionDescribeDBParameterGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBParameterGroups',
    '/#Action=DescribeDBParameterGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeDBParameterGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBParameterGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBParameterGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBParameterGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBParameterGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBParameterGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBParameterGroups'].get({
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

export function getPostActionDescribeDBParameterGroupsMutationKey() {
  return [
    '#Action=DescribeDBParameterGroups',
    '/#Action=DescribeDBParameterGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeDBParameterGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBParameterGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBParameterGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameterGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBParameterGroups']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBParameterGroupsMutationOptions<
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

export function getActionDescribeDBParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBParameters', '/#Action=DescribeDBParameters', keyArgs] as const
}

export function getActionDescribeDBParametersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBParameters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBParametersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBParametersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBParameters'].get({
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

export function getPostActionDescribeDBParametersMutationKey() {
  return ['#Action=DescribeDBParameters', '/#Action=DescribeDBParameters', 'POST'] as const
}

export function getPostActionDescribeDBParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBParameters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBParameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBParameters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBParameters']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBParametersMutationOptions<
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

export function getActionDescribeDBSubnetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBSubnetGroups', '/#Action=DescribeDBSubnetGroups', keyArgs] as const
}

export function getActionDescribeDBSubnetGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBSubnetGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBSubnetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBSubnetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBSubnetGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBSubnetGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBSubnetGroups'].get({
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

export function getPostActionDescribeDBSubnetGroupsMutationKey() {
  return ['#Action=DescribeDBSubnetGroups', '/#Action=DescribeDBSubnetGroups', 'POST'] as const
}

export function getPostActionDescribeDBSubnetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBSubnetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBSubnetGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBSubnetGroups']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBSubnetGroupsMutationOptions<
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

export function getActionDescribeEngineDefaultClusterParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEngineDefaultClusterParameters',
    '/#Action=DescribeEngineDefaultClusterParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeEngineDefaultClusterParametersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeEngineDefaultClusterParametersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeEngineDefaultClusterParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeEngineDefaultClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeEngineDefaultClusterParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeEngineDefaultClusterParametersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeEngineDefaultClusterParameters'].get({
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

export function getPostActionDescribeEngineDefaultClusterParametersMutationKey() {
  return [
    '#Action=DescribeEngineDefaultClusterParameters',
    '/#Action=DescribeEngineDefaultClusterParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeEngineDefaultClusterParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEngineDefaultClusterParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEngineDefaultClusterParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEngineDefaultClusterParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeEngineDefaultClusterParameters']['post']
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
  const mutationDefaults = getPostActionDescribeEngineDefaultClusterParametersMutationOptions<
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

export function getActionDescribeEngineDefaultParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEngineDefaultParameters',
    '/#Action=DescribeEngineDefaultParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeEngineDefaultParametersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeEngineDefaultParametersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeEngineDefaultParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeEngineDefaultParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeEngineDefaultParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeEngineDefaultParametersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeEngineDefaultParameters'].get({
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

export function getPostActionDescribeEngineDefaultParametersMutationKey() {
  return [
    '#Action=DescribeEngineDefaultParameters',
    '/#Action=DescribeEngineDefaultParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeEngineDefaultParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEngineDefaultParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEngineDefaultParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEngineDefaultParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeEngineDefaultParameters']['post']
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
  const mutationDefaults = getPostActionDescribeEngineDefaultParametersMutationOptions<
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

export function getActionDescribeEventCategoriesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', keyArgs] as const
}

export function getActionDescribeEventCategoriesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0],
) {
  return {
    queryKey: getActionDescribeEventCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeEventCategories'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeEventCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeEventCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeEventCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeEventCategories'].get({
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

export function getPostActionDescribeEventCategoriesMutationKey() {
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', 'POST'] as const
}

export function getPostActionDescribeEventCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEventCategories'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEventCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeEventCategoriesMutationOptions<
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

export function getActionDescribeEventSubscriptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    keyArgs,
  ] as const
}

export function getActionDescribeEventSubscriptionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0],
) {
  return {
    queryKey: getActionDescribeEventSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeEventSubscriptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeEventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeEventSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeEventSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeEventSubscriptions'].get({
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

export function getPostActionDescribeEventSubscriptionsMutationKey() {
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    'POST',
  ] as const
}

export function getPostActionDescribeEventSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEventSubscriptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEventSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeEventSubscriptionsMutationOptions<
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

export function getActionDescribeEventsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', keyArgs] as const
}

export function getActionDescribeEventsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  return {
    queryKey: getActionDescribeEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeEvents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeEvents'].get({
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

export function getPostActionDescribeEventsMutationKey() {
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', 'POST'] as const
}

export function getPostActionDescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEvents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeGlobalClustersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeGlobalClusters', '/#Action=DescribeGlobalClusters', keyArgs] as const
}

export function getActionDescribeGlobalClustersQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['get']>[0],
) {
  return {
    queryKey: getActionDescribeGlobalClustersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeGlobalClusters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeGlobalClusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeGlobalClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeGlobalClustersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeGlobalClusters'].get({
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

export function getPostActionDescribeGlobalClustersMutationKey() {
  return ['#Action=DescribeGlobalClusters', '/#Action=DescribeGlobalClusters', 'POST'] as const
}

export function getPostActionDescribeGlobalClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeGlobalClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeGlobalClusters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeGlobalClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalClusters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeGlobalClusters']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeGlobalClustersMutationOptions<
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

export function getActionDescribeOrderableDBInstanceOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeOrderableDBInstanceOptions',
    '/#Action=DescribeOrderableDBInstanceOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeOrderableDBInstanceOptionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>[0],
) {
  return {
    queryKey: getActionDescribeOrderableDBInstanceOptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeOrderableDBInstanceOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeOrderableDBInstanceOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeOrderableDBInstanceOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeOrderableDBInstanceOptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeOrderableDBInstanceOptions'].get({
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

export function getPostActionDescribeOrderableDBInstanceOptionsMutationKey() {
  return [
    '#Action=DescribeOrderableDBInstanceOptions',
    '/#Action=DescribeOrderableDBInstanceOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeOrderableDBInstanceOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeOrderableDBInstanceOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeOrderableDBInstanceOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeOrderableDBInstanceOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeOrderableDBInstanceOptions']['post']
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
  const mutationDefaults = getPostActionDescribeOrderableDBInstanceOptionsMutationOptions<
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

export function getActionDescribePendingMaintenanceActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribePendingMaintenanceActions',
    '/#Action=DescribePendingMaintenanceActions',
    keyArgs,
  ] as const
}

export function getActionDescribePendingMaintenanceActionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>[0],
) {
  return {
    queryKey: getActionDescribePendingMaintenanceActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribePendingMaintenanceActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribePendingMaintenanceActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribePendingMaintenanceActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePendingMaintenanceActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribePendingMaintenanceActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribePendingMaintenanceActions'].get({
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

export function getPostActionDescribePendingMaintenanceActionsMutationKey() {
  return [
    '#Action=DescribePendingMaintenanceActions',
    '/#Action=DescribePendingMaintenanceActions',
    'POST',
  ] as const
}

export function getPostActionDescribePendingMaintenanceActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribePendingMaintenanceActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribePendingMaintenanceActions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribePendingMaintenanceActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribePendingMaintenanceActions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribePendingMaintenanceActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribePendingMaintenanceActions']['post']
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
  const mutationDefaults = getPostActionDescribePendingMaintenanceActionsMutationOptions<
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

export function getActionDescribeValidDBInstanceModificationsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeValidDBInstanceModifications',
    '/#Action=DescribeValidDBInstanceModifications',
    keyArgs,
  ] as const
}

export function getActionDescribeValidDBInstanceModificationsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>[0],
) {
  return {
    queryKey: getActionDescribeValidDBInstanceModificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeValidDBInstanceModifications'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeValidDBInstanceModifications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeValidDBInstanceModificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeValidDBInstanceModifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeValidDBInstanceModificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeValidDBInstanceModifications'].get({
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

export function getPostActionDescribeValidDBInstanceModificationsMutationKey() {
  return [
    '#Action=DescribeValidDBInstanceModifications',
    '/#Action=DescribeValidDBInstanceModifications',
    'POST',
  ] as const
}

export function getPostActionDescribeValidDBInstanceModificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeValidDBInstanceModifications']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DescribeValidDBInstanceModifications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeValidDBInstanceModificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeValidDBInstanceModifications'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeValidDBInstanceModifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeValidDBInstanceModifications']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeValidDBInstanceModifications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeValidDBInstanceModifications']['post']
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
  const mutationDefaults = getPostActionDescribeValidDBInstanceModificationsMutationOptions<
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

export function getActionFailoverDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=FailoverDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=FailoverDBCluster', '/#Action=FailoverDBCluster', keyArgs] as const
}

export function getActionFailoverDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=FailoverDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionFailoverDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=FailoverDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionFailoverDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionFailoverDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=FailoverDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionFailoverDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=FailoverDBCluster'].get({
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

export function getPostActionFailoverDBClusterMutationKey() {
  return ['#Action=FailoverDBCluster', '/#Action=FailoverDBCluster', 'POST'] as const
}

export function getPostActionFailoverDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=FailoverDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=FailoverDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFailoverDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=FailoverDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionFailoverDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=FailoverDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=FailoverDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionFailoverDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionFailoverGlobalClusterQueryKey(
  options: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=FailoverGlobalCluster', '/#Action=FailoverGlobalCluster', keyArgs] as const
}

export function getActionFailoverGlobalClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['get']>[0],
) {
  return {
    queryKey: getActionFailoverGlobalClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=FailoverGlobalCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionFailoverGlobalCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionFailoverGlobalClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionFailoverGlobalClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=FailoverGlobalCluster'].get({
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

export function getPostActionFailoverGlobalClusterMutationKey() {
  return ['#Action=FailoverGlobalCluster', '/#Action=FailoverGlobalCluster', 'POST'] as const
}

export function getPostActionFailoverGlobalClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFailoverGlobalClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=FailoverGlobalCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionFailoverGlobalCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=FailoverGlobalCluster']['post']>[1]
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
  const mutationDefaults = getPostActionFailoverGlobalClusterMutationOptions<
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

export function getActionListTagsForResourceQueryKey(
  options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', keyArgs] as const
}

export function getActionListTagsForResourceQueryOptions(
  options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0],
) {
  return {
    queryKey: getActionListTagsForResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListTagsForResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListTagsForResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListTagsForResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListTagsForResource'].get({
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

export function usePostActionListTagsForResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTagsForResourceMutationOptions<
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

export function getActionModifyDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBCluster', '/#Action=ModifyDBCluster', keyArgs] as const
}

export function getActionModifyDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBCluster'].get({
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

export function getPostActionModifyDBClusterMutationKey() {
  return ['#Action=ModifyDBCluster', '/#Action=ModifyDBCluster', 'POST'] as const
}

export function getPostActionModifyDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyDBClusterEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBClusterEndpoint', '/#Action=ModifyDBClusterEndpoint', keyArgs] as const
}

export function getActionModifyDBClusterEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBClusterEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBClusterEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBClusterEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBClusterEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBClusterEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBClusterEndpoint'].get({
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

export function getPostActionModifyDBClusterEndpointMutationKey() {
  return ['#Action=ModifyDBClusterEndpoint', '/#Action=ModifyDBClusterEndpoint', 'POST'] as const
}

export function getPostActionModifyDBClusterEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBClusterEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBClusterEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBClusterEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBClusterEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBClusterEndpointMutationOptions<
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

export function getActionModifyDBClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyDBClusterParameterGroup',
    '/#Action=ModifyDBClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionModifyDBClusterParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBClusterParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBClusterParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBClusterParameterGroup'].get({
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

export function getPostActionModifyDBClusterParameterGroupMutationKey() {
  return [
    '#Action=ModifyDBClusterParameterGroup',
    '/#Action=ModifyDBClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionModifyDBClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBClusterParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBClusterParameterGroupMutationOptions<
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

export function getActionModifyDBClusterSnapshotAttributeQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyDBClusterSnapshotAttribute',
    '/#Action=ModifyDBClusterSnapshotAttribute',
    keyArgs,
  ] as const
}

export function getActionModifyDBClusterSnapshotAttributeQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBClusterSnapshotAttributeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBClusterSnapshotAttribute'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBClusterSnapshotAttribute<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBClusterSnapshotAttributeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBClusterSnapshotAttributeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBClusterSnapshotAttribute'].get({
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

export function getPostActionModifyDBClusterSnapshotAttributeMutationKey() {
  return [
    '#Action=ModifyDBClusterSnapshotAttribute',
    '/#Action=ModifyDBClusterSnapshotAttribute',
    'POST',
  ] as const
}

export function getPostActionModifyDBClusterSnapshotAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBClusterSnapshotAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBClusterSnapshotAttribute'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBClusterSnapshotAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ModifyDBClusterSnapshotAttribute']['post']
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
  const mutationDefaults = getPostActionModifyDBClusterSnapshotAttributeMutationOptions<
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

export function getActionModifyDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBInstance', '/#Action=ModifyDBInstance', keyArgs] as const
}

export function getActionModifyDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBInstance'].get({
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

export function getPostActionModifyDBInstanceMutationKey() {
  return ['#Action=ModifyDBInstance', '/#Action=ModifyDBInstance', 'POST'] as const
}

export function getPostActionModifyDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyDBParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBParameterGroup', '/#Action=ModifyDBParameterGroup', keyArgs] as const
}

export function getActionModifyDBParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBParameterGroup'].get({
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

export function getPostActionModifyDBParameterGroupMutationKey() {
  return ['#Action=ModifyDBParameterGroup', '/#Action=ModifyDBParameterGroup', 'POST'] as const
}

export function getPostActionModifyDBParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBParameterGroupMutationOptions<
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

export function getActionModifyDBSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBSubnetGroup', '/#Action=ModifyDBSubnetGroup', keyArgs] as const
}

export function getActionModifyDBSubnetGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBSubnetGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBSubnetGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBSubnetGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBSubnetGroup'].get({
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

export function getPostActionModifyDBSubnetGroupMutationKey() {
  return ['#Action=ModifyDBSubnetGroup', '/#Action=ModifyDBSubnetGroup', 'POST'] as const
}

export function getPostActionModifyDBSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBSubnetGroup']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBSubnetGroupMutationOptions<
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

export function getActionModifyEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', keyArgs] as const
}

export function getActionModifyEventSubscriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0],
) {
  return {
    queryKey: getActionModifyEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyEventSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyEventSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyEventSubscription'].get({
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

export function getPostActionModifyEventSubscriptionMutationKey() {
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', 'POST'] as const
}

export function getPostActionModifyEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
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
  const mutationDefaults = getPostActionModifyEventSubscriptionMutationOptions<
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

export function getActionModifyGlobalClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyGlobalCluster', '/#Action=ModifyGlobalCluster', keyArgs] as const
}

export function getActionModifyGlobalClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['get']>[0],
) {
  return {
    queryKey: getActionModifyGlobalClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyGlobalCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyGlobalCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyGlobalClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyGlobalClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyGlobalCluster'].get({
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

export function getPostActionModifyGlobalClusterMutationKey() {
  return ['#Action=ModifyGlobalCluster', '/#Action=ModifyGlobalCluster', 'POST'] as const
}

export function getPostActionModifyGlobalClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyGlobalClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyGlobalCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyGlobalCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyGlobalCluster']['post']>[1]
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
  const mutationDefaults = getPostActionModifyGlobalClusterMutationOptions<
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

export function getActionPromoteReadReplicaDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PromoteReadReplicaDBCluster',
    '/#Action=PromoteReadReplicaDBCluster',
    keyArgs,
  ] as const
}

export function getActionPromoteReadReplicaDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionPromoteReadReplicaDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PromoteReadReplicaDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPromoteReadReplicaDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPromoteReadReplicaDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPromoteReadReplicaDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PromoteReadReplicaDBCluster'].get({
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

export function getPostActionPromoteReadReplicaDBClusterMutationKey() {
  return [
    '#Action=PromoteReadReplicaDBCluster',
    '/#Action=PromoteReadReplicaDBCluster',
    'POST',
  ] as const
}

export function getPostActionPromoteReadReplicaDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPromoteReadReplicaDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PromoteReadReplicaDBCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPromoteReadReplicaDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=PromoteReadReplicaDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionPromoteReadReplicaDBClusterMutationOptions<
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

export function getActionRebootDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=RebootDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebootDBInstance', '/#Action=RebootDBInstance', keyArgs] as const
}

export function getActionRebootDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=RebootDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionRebootDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RebootDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRebootDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRebootDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebootDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRebootDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RebootDBInstance'].get({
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

export function getPostActionRebootDBInstanceMutationKey() {
  return ['#Action=RebootDBInstance', '/#Action=RebootDBInstance', 'POST'] as const
}

export function getPostActionRebootDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebootDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebootDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebootDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebootDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRebootDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RebootDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=RebootDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionRebootDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRemoveFromGlobalClusterQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveFromGlobalCluster', '/#Action=RemoveFromGlobalCluster', keyArgs] as const
}

export function getActionRemoveFromGlobalClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>[0],
) {
  return {
    queryKey: getActionRemoveFromGlobalClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveFromGlobalCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRemoveFromGlobalCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveFromGlobalClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveFromGlobalClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveFromGlobalCluster'].get({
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

export function getPostActionRemoveFromGlobalClusterMutationKey() {
  return ['#Action=RemoveFromGlobalCluster', '/#Action=RemoveFromGlobalCluster', 'POST'] as const
}

export function getPostActionRemoveFromGlobalClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveFromGlobalClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveFromGlobalCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveFromGlobalCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemoveFromGlobalCluster']['post']>[1]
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
  const mutationDefaults = getPostActionRemoveFromGlobalClusterMutationOptions<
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

export function getActionRemoveRoleFromDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveRoleFromDBCluster', '/#Action=RemoveRoleFromDBCluster', keyArgs] as const
}

export function getActionRemoveRoleFromDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionRemoveRoleFromDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveRoleFromDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRemoveRoleFromDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveRoleFromDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveRoleFromDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveRoleFromDBCluster'].get({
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

export function getPostActionRemoveRoleFromDBClusterMutationKey() {
  return ['#Action=RemoveRoleFromDBCluster', '/#Action=RemoveRoleFromDBCluster', 'POST'] as const
}

export function getPostActionRemoveRoleFromDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveRoleFromDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveRoleFromDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveRoleFromDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemoveRoleFromDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionRemoveRoleFromDBClusterMutationOptions<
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

export function getActionRemoveSourceIdentifierFromSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RemoveSourceIdentifierFromSubscription',
    '/#Action=RemoveSourceIdentifierFromSubscription',
    keyArgs,
  ] as const
}

export function getActionRemoveSourceIdentifierFromSubscriptionQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>[0],
) {
  return {
    queryKey: getActionRemoveSourceIdentifierFromSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveSourceIdentifierFromSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRemoveSourceIdentifierFromSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveSourceIdentifierFromSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveSourceIdentifierFromSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveSourceIdentifierFromSubscription'].get({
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

export function getPostActionRemoveSourceIdentifierFromSubscriptionMutationKey() {
  return [
    '#Action=RemoveSourceIdentifierFromSubscription',
    '/#Action=RemoveSourceIdentifierFromSubscription',
    'POST',
  ] as const
}

export function getPostActionRemoveSourceIdentifierFromSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveSourceIdentifierFromSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveSourceIdentifierFromSubscription'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveSourceIdentifierFromSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=RemoveSourceIdentifierFromSubscription']['post']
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
  const mutationDefaults = getPostActionRemoveSourceIdentifierFromSubscriptionMutationOptions<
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

export function getActionRemoveTagsFromResourceQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveTagsFromResource', '/#Action=RemoveTagsFromResource', keyArgs] as const
}

export function getActionRemoveTagsFromResourceQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0],
) {
  return {
    queryKey: getActionRemoveTagsFromResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveTagsFromResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRemoveTagsFromResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveTagsFromResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveTagsFromResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveTagsFromResource'].get({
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

export function getPostActionRemoveTagsFromResourceMutationKey() {
  return ['#Action=RemoveTagsFromResource', '/#Action=RemoveTagsFromResource', 'POST'] as const
}

export function getPostActionRemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveTagsFromResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveTagsFromResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['post']>[1]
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
  const mutationDefaults = getPostActionRemoveTagsFromResourceMutationOptions<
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

export function getActionResetDBClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ResetDBClusterParameterGroup',
    '/#Action=ResetDBClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionResetDBClusterParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionResetDBClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ResetDBClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionResetDBClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResetDBClusterParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionResetDBClusterParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ResetDBClusterParameterGroup'].get({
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

export function getPostActionResetDBClusterParameterGroupMutationKey() {
  return [
    '#Action=ResetDBClusterParameterGroup',
    '/#Action=ResetDBClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionResetDBClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResetDBClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResetDBClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResetDBClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResetDBClusterParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionResetDBClusterParameterGroupMutationOptions<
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

export function getActionResetDBParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResetDBParameterGroup', '/#Action=ResetDBParameterGroup', keyArgs] as const
}

export function getActionResetDBParameterGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['get']>[0],
) {
  return {
    queryKey: getActionResetDBParameterGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ResetDBParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionResetDBParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResetDBParameterGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionResetDBParameterGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ResetDBParameterGroup'].get({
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

export function getPostActionResetDBParameterGroupMutationKey() {
  return ['#Action=ResetDBParameterGroup', '/#Action=ResetDBParameterGroup', 'POST'] as const
}

export function getPostActionResetDBParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResetDBParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResetDBParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResetDBParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetDBParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResetDBParameterGroup']['post']>[1]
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
  const mutationDefaults = getPostActionResetDBParameterGroupMutationOptions<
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

export function getActionRestoreDBClusterFromSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreDBClusterFromSnapshot',
    '/#Action=RestoreDBClusterFromSnapshot',
    keyArgs,
  ] as const
}

export function getActionRestoreDBClusterFromSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBClusterFromSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBClusterFromSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBClusterFromSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBClusterFromSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBClusterFromSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBClusterFromSnapshot'].get({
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

export function getPostActionRestoreDBClusterFromSnapshotMutationKey() {
  return [
    '#Action=RestoreDBClusterFromSnapshot',
    '/#Action=RestoreDBClusterFromSnapshot',
    'POST',
  ] as const
}

export function getPostActionRestoreDBClusterFromSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBClusterFromSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBClusterFromSnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBClusterFromSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=RestoreDBClusterFromSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionRestoreDBClusterFromSnapshotMutationOptions<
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

export function getActionRestoreDBClusterToPointInTimeQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreDBClusterToPointInTime',
    '/#Action=RestoreDBClusterToPointInTime',
    keyArgs,
  ] as const
}

export function getActionRestoreDBClusterToPointInTimeQueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBClusterToPointInTimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBClusterToPointInTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBClusterToPointInTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBClusterToPointInTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBClusterToPointInTimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBClusterToPointInTime'].get({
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

export function getPostActionRestoreDBClusterToPointInTimeMutationKey() {
  return [
    '#Action=RestoreDBClusterToPointInTime',
    '/#Action=RestoreDBClusterToPointInTime',
    'POST',
  ] as const
}

export function getPostActionRestoreDBClusterToPointInTimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBClusterToPointInTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBClusterToPointInTime'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBClusterToPointInTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>[0]
            options: Parameters<(typeof client)['#Action=RestoreDBClusterToPointInTime']['post']>[1]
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
  const mutationDefaults = getPostActionRestoreDBClusterToPointInTimeMutationOptions<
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

export function getActionStartDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=StartDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartDBCluster', '/#Action=StartDBCluster', keyArgs] as const
}

export function getActionStartDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=StartDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionStartDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StartDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StartDBCluster'].get({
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

export function getPostActionStartDBClusterMutationKey() {
  return ['#Action=StartDBCluster', '/#Action=StartDBCluster', 'POST'] as const
}

export function getPostActionStartDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionStartDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionStopDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=StopDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StopDBCluster', '/#Action=StopDBCluster', keyArgs] as const
}

export function getActionStopDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=StopDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionStopDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StopDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStopDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStopDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStopDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StopDBCluster'].get({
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

export function getPostActionStopDBClusterMutationKey() {
  return ['#Action=StopDBCluster', '/#Action=StopDBCluster', 'POST'] as const
}

export function getPostActionStopDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StopDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=StopDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StopDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStopDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StopDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=StopDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionStopDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
