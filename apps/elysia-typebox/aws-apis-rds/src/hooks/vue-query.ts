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

export function getActionAddRoleToDBInstanceKey() {
  return ['#Action=AddRoleToDBInstance'] as const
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

export function getActionAuthorizeDBSecurityGroupIngressKey() {
  return ['#Action=AuthorizeDBSecurityGroupIngress'] as const
}

export function getActionBacktrackDBClusterKey() {
  return ['#Action=BacktrackDBCluster'] as const
}

export function getActionCancelExportTaskKey() {
  return ['#Action=CancelExportTask'] as const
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

export function getActionCopyDBSnapshotKey() {
  return ['#Action=CopyDBSnapshot'] as const
}

export function getActionCopyOptionGroupKey() {
  return ['#Action=CopyOptionGroup'] as const
}

export function getActionCreateBlueGreenDeploymentKey() {
  return ['#Action=CreateBlueGreenDeployment'] as const
}

export function getActionCreateCustomDBEngineVersionKey() {
  return ['#Action=CreateCustomDBEngineVersion'] as const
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

export function getActionCreateDBInstanceReadReplicaKey() {
  return ['#Action=CreateDBInstanceReadReplica'] as const
}

export function getActionCreateDBParameterGroupKey() {
  return ['#Action=CreateDBParameterGroup'] as const
}

export function getActionCreateDBProxyKey() {
  return ['#Action=CreateDBProxy'] as const
}

export function getActionCreateDBProxyEndpointKey() {
  return ['#Action=CreateDBProxyEndpoint'] as const
}

export function getActionCreateDBSecurityGroupKey() {
  return ['#Action=CreateDBSecurityGroup'] as const
}

export function getActionCreateDBSnapshotKey() {
  return ['#Action=CreateDBSnapshot'] as const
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

export function getActionCreateOptionGroupKey() {
  return ['#Action=CreateOptionGroup'] as const
}

export function getActionDeleteBlueGreenDeploymentKey() {
  return ['#Action=DeleteBlueGreenDeployment'] as const
}

export function getActionDeleteCustomDBEngineVersionKey() {
  return ['#Action=DeleteCustomDBEngineVersion'] as const
}

export function getActionDeleteDBClusterKey() {
  return ['#Action=DeleteDBCluster'] as const
}

export function getActionDeleteDBClusterAutomatedBackupKey() {
  return ['#Action=DeleteDBClusterAutomatedBackup'] as const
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

export function getActionDeleteDBInstanceAutomatedBackupKey() {
  return ['#Action=DeleteDBInstanceAutomatedBackup'] as const
}

export function getActionDeleteDBParameterGroupKey() {
  return ['#Action=DeleteDBParameterGroup'] as const
}

export function getActionDeleteDBProxyKey() {
  return ['#Action=DeleteDBProxy'] as const
}

export function getActionDeleteDBProxyEndpointKey() {
  return ['#Action=DeleteDBProxyEndpoint'] as const
}

export function getActionDeleteDBSecurityGroupKey() {
  return ['#Action=DeleteDBSecurityGroup'] as const
}

export function getActionDeleteDBSnapshotKey() {
  return ['#Action=DeleteDBSnapshot'] as const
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

export function getActionDeleteOptionGroupKey() {
  return ['#Action=DeleteOptionGroup'] as const
}

export function getActionDeregisterDBProxyTargetsKey() {
  return ['#Action=DeregisterDBProxyTargets'] as const
}

export function getActionDescribeAccountAttributesKey() {
  return ['#Action=DescribeAccountAttributes'] as const
}

export function getActionDescribeBlueGreenDeploymentsKey() {
  return ['#Action=DescribeBlueGreenDeployments'] as const
}

export function getActionDescribeCertificatesKey() {
  return ['#Action=DescribeCertificates'] as const
}

export function getActionDescribeDBClusterAutomatedBackupsKey() {
  return ['#Action=DescribeDBClusterAutomatedBackups'] as const
}

export function getActionDescribeDBClusterBacktracksKey() {
  return ['#Action=DescribeDBClusterBacktracks'] as const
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

export function getActionDescribeDBInstanceAutomatedBackupsKey() {
  return ['#Action=DescribeDBInstanceAutomatedBackups'] as const
}

export function getActionDescribeDBInstancesKey() {
  return ['#Action=DescribeDBInstances'] as const
}

export function getActionDescribeDBLogFilesKey() {
  return ['#Action=DescribeDBLogFiles'] as const
}

export function getActionDescribeDBParameterGroupsKey() {
  return ['#Action=DescribeDBParameterGroups'] as const
}

export function getActionDescribeDBParametersKey() {
  return ['#Action=DescribeDBParameters'] as const
}

export function getActionDescribeDBProxiesKey() {
  return ['#Action=DescribeDBProxies'] as const
}

export function getActionDescribeDBProxyEndpointsKey() {
  return ['#Action=DescribeDBProxyEndpoints'] as const
}

export function getActionDescribeDBProxyTargetGroupsKey() {
  return ['#Action=DescribeDBProxyTargetGroups'] as const
}

export function getActionDescribeDBProxyTargetsKey() {
  return ['#Action=DescribeDBProxyTargets'] as const
}

export function getActionDescribeDBSecurityGroupsKey() {
  return ['#Action=DescribeDBSecurityGroups'] as const
}

export function getActionDescribeDBSnapshotAttributesKey() {
  return ['#Action=DescribeDBSnapshotAttributes'] as const
}

export function getActionDescribeDBSnapshotsKey() {
  return ['#Action=DescribeDBSnapshots'] as const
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

export function getActionDescribeExportTasksKey() {
  return ['#Action=DescribeExportTasks'] as const
}

export function getActionDescribeGlobalClustersKey() {
  return ['#Action=DescribeGlobalClusters'] as const
}

export function getActionDescribeOptionGroupOptionsKey() {
  return ['#Action=DescribeOptionGroupOptions'] as const
}

export function getActionDescribeOptionGroupsKey() {
  return ['#Action=DescribeOptionGroups'] as const
}

export function getActionDescribeOrderableDBInstanceOptionsKey() {
  return ['#Action=DescribeOrderableDBInstanceOptions'] as const
}

export function getActionDescribePendingMaintenanceActionsKey() {
  return ['#Action=DescribePendingMaintenanceActions'] as const
}

export function getActionDescribeReservedDBInstancesKey() {
  return ['#Action=DescribeReservedDBInstances'] as const
}

export function getActionDescribeReservedDBInstancesOfferingsKey() {
  return ['#Action=DescribeReservedDBInstancesOfferings'] as const
}

export function getActionDescribeSourceRegionsKey() {
  return ['#Action=DescribeSourceRegions'] as const
}

export function getActionDescribeValidDBInstanceModificationsKey() {
  return ['#Action=DescribeValidDBInstanceModifications'] as const
}

export function getActionDownloadDBLogFilePortionKey() {
  return ['#Action=DownloadDBLogFilePortion'] as const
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

export function getActionModifyActivityStreamKey() {
  return ['#Action=ModifyActivityStream'] as const
}

export function getActionModifyCertificatesKey() {
  return ['#Action=ModifyCertificates'] as const
}

export function getActionModifyCurrentDBClusterCapacityKey() {
  return ['#Action=ModifyCurrentDBClusterCapacity'] as const
}

export function getActionModifyCustomDBEngineVersionKey() {
  return ['#Action=ModifyCustomDBEngineVersion'] as const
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

export function getActionModifyDBProxyKey() {
  return ['#Action=ModifyDBProxy'] as const
}

export function getActionModifyDBProxyEndpointKey() {
  return ['#Action=ModifyDBProxyEndpoint'] as const
}

export function getActionModifyDBProxyTargetGroupKey() {
  return ['#Action=ModifyDBProxyTargetGroup'] as const
}

export function getActionModifyDBSnapshotKey() {
  return ['#Action=ModifyDBSnapshot'] as const
}

export function getActionModifyDBSnapshotAttributeKey() {
  return ['#Action=ModifyDBSnapshotAttribute'] as const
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

export function getActionModifyOptionGroupKey() {
  return ['#Action=ModifyOptionGroup'] as const
}

export function getActionPromoteReadReplicaKey() {
  return ['#Action=PromoteReadReplica'] as const
}

export function getActionPromoteReadReplicaDBClusterKey() {
  return ['#Action=PromoteReadReplicaDBCluster'] as const
}

export function getActionPurchaseReservedDBInstancesOfferingKey() {
  return ['#Action=PurchaseReservedDBInstancesOffering'] as const
}

export function getActionRebootDBClusterKey() {
  return ['#Action=RebootDBCluster'] as const
}

export function getActionRebootDBInstanceKey() {
  return ['#Action=RebootDBInstance'] as const
}

export function getActionRegisterDBProxyTargetsKey() {
  return ['#Action=RegisterDBProxyTargets'] as const
}

export function getActionRemoveFromGlobalClusterKey() {
  return ['#Action=RemoveFromGlobalCluster'] as const
}

export function getActionRemoveRoleFromDBClusterKey() {
  return ['#Action=RemoveRoleFromDBCluster'] as const
}

export function getActionRemoveRoleFromDBInstanceKey() {
  return ['#Action=RemoveRoleFromDBInstance'] as const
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

export function getActionRestoreDBClusterFromS3Key() {
  return ['#Action=RestoreDBClusterFromS3'] as const
}

export function getActionRestoreDBClusterFromSnapshotKey() {
  return ['#Action=RestoreDBClusterFromSnapshot'] as const
}

export function getActionRestoreDBClusterToPointInTimeKey() {
  return ['#Action=RestoreDBClusterToPointInTime'] as const
}

export function getActionRestoreDBInstanceFromDBSnapshotKey() {
  return ['#Action=RestoreDBInstanceFromDBSnapshot'] as const
}

export function getActionRestoreDBInstanceFromS3Key() {
  return ['#Action=RestoreDBInstanceFromS3'] as const
}

export function getActionRestoreDBInstanceToPointInTimeKey() {
  return ['#Action=RestoreDBInstanceToPointInTime'] as const
}

export function getActionRevokeDBSecurityGroupIngressKey() {
  return ['#Action=RevokeDBSecurityGroupIngress'] as const
}

export function getActionStartActivityStreamKey() {
  return ['#Action=StartActivityStream'] as const
}

export function getActionStartDBClusterKey() {
  return ['#Action=StartDBCluster'] as const
}

export function getActionStartDBInstanceKey() {
  return ['#Action=StartDBInstance'] as const
}

export function getActionStartDBInstanceAutomatedBackupsReplicationKey() {
  return ['#Action=StartDBInstanceAutomatedBackupsReplication'] as const
}

export function getActionStartExportTaskKey() {
  return ['#Action=StartExportTask'] as const
}

export function getActionStopActivityStreamKey() {
  return ['#Action=StopActivityStream'] as const
}

export function getActionStopDBClusterKey() {
  return ['#Action=StopDBCluster'] as const
}

export function getActionStopDBInstanceKey() {
  return ['#Action=StopDBInstance'] as const
}

export function getActionStopDBInstanceAutomatedBackupsReplicationKey() {
  return ['#Action=StopDBInstanceAutomatedBackupsReplication'] as const
}

export function getActionSwitchoverBlueGreenDeploymentKey() {
  return ['#Action=SwitchoverBlueGreenDeployment'] as const
}

export function getActionSwitchoverReadReplicaKey() {
  return ['#Action=SwitchoverReadReplica'] as const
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

export function getActionAddRoleToDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddRoleToDBInstance', '/#Action=AddRoleToDBInstance', keyArgs] as const
}

export function getActionAddRoleToDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionAddRoleToDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AddRoleToDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionAddRoleToDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAddRoleToDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAddRoleToDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AddRoleToDBInstance'].get({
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

export function getPostActionAddRoleToDBInstanceMutationKey() {
  return ['#Action=AddRoleToDBInstance', '/#Action=AddRoleToDBInstance', 'POST'] as const
}

export function getPostActionAddRoleToDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddRoleToDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddRoleToDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddRoleToDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddRoleToDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddRoleToDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionAddRoleToDBInstanceMutationOptions<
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

export function getActionAuthorizeDBSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AuthorizeDBSecurityGroupIngress',
    '/#Action=AuthorizeDBSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionAuthorizeDBSecurityGroupIngressQueryOptions(
  options: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>[0],
) {
  return {
    queryKey: getActionAuthorizeDBSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=AuthorizeDBSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionAuthorizeDBSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionAuthorizeDBSecurityGroupIngressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionAuthorizeDBSecurityGroupIngressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=AuthorizeDBSecurityGroupIngress'].get({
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

export function getPostActionAuthorizeDBSecurityGroupIngressMutationKey() {
  return [
    '#Action=AuthorizeDBSecurityGroupIngress',
    '/#Action=AuthorizeDBSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionAuthorizeDBSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeDBSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeDBSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAuthorizeDBSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=AuthorizeDBSecurityGroupIngress']['post']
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
  const mutationDefaults = getPostActionAuthorizeDBSecurityGroupIngressMutationOptions<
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

export function getActionBacktrackDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=BacktrackDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BacktrackDBCluster', '/#Action=BacktrackDBCluster', keyArgs] as const
}

export function getActionBacktrackDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=BacktrackDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionBacktrackDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=BacktrackDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionBacktrackDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionBacktrackDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BacktrackDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionBacktrackDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=BacktrackDBCluster'].get({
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

export function getPostActionBacktrackDBClusterMutationKey() {
  return ['#Action=BacktrackDBCluster', '/#Action=BacktrackDBCluster', 'POST'] as const
}

export function getPostActionBacktrackDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BacktrackDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=BacktrackDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBacktrackDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BacktrackDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionBacktrackDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BacktrackDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BacktrackDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=BacktrackDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionBacktrackDBClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCancelExportTaskQueryKey(
  options: Parameters<(typeof client)['#Action=CancelExportTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelExportTask', '/#Action=CancelExportTask', keyArgs] as const
}

export function getActionCancelExportTaskQueryOptions(
  options: Parameters<(typeof client)['#Action=CancelExportTask']['get']>[0],
) {
  return {
    queryKey: getActionCancelExportTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CancelExportTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCancelExportTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCancelExportTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelExportTask']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCancelExportTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CancelExportTask'].get({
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

export function getPostActionCancelExportTaskMutationKey() {
  return ['#Action=CancelExportTask', '/#Action=CancelExportTask', 'POST'] as const
}

export function getPostActionCancelExportTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CancelExportTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelExportTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCancelExportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CancelExportTask'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCancelExportTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CancelExportTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CancelExportTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelExportTask']['post']>[1]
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
  const mutationDefaults = getPostActionCancelExportTaskMutationOptions<TError, TOnMutateResult>()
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

export function getActionCopyDBSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CopyDBSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyDBSnapshot', '/#Action=CopyDBSnapshot', keyArgs] as const
}

export function getActionCopyDBSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=CopyDBSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionCopyDBSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CopyDBSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCopyDBSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCopyDBSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyDBSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCopyDBSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CopyDBSnapshot'].get({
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

export function getPostActionCopyDBSnapshotMutationKey() {
  return ['#Action=CopyDBSnapshot', '/#Action=CopyDBSnapshot', 'POST'] as const
}

export function getPostActionCopyDBSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyDBSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyDBSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyDBSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyDBSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyDBSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyDBSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopyDBSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyDBSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionCopyDBSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCopyOptionGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CopyOptionGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyOptionGroup', '/#Action=CopyOptionGroup', keyArgs] as const
}

export function getActionCopyOptionGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CopyOptionGroup']['get']>[0],
) {
  return {
    queryKey: getActionCopyOptionGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CopyOptionGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCopyOptionGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCopyOptionGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyOptionGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCopyOptionGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CopyOptionGroup'].get({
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

export function getPostActionCopyOptionGroupMutationKey() {
  return ['#Action=CopyOptionGroup', '/#Action=CopyOptionGroup', 'POST'] as const
}

export function getPostActionCopyOptionGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyOptionGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyOptionGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyOptionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyOptionGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyOptionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopyOptionGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopyOptionGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyOptionGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCopyOptionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateBlueGreenDeploymentQueryKey(
  options: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateBlueGreenDeployment',
    '/#Action=CreateBlueGreenDeployment',
    keyArgs,
  ] as const
}

export function getActionCreateBlueGreenDeploymentQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>[0],
) {
  return {
    queryKey: getActionCreateBlueGreenDeploymentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateBlueGreenDeployment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateBlueGreenDeployment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateBlueGreenDeploymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateBlueGreenDeploymentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateBlueGreenDeployment'].get({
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

export function getPostActionCreateBlueGreenDeploymentMutationKey() {
  return [
    '#Action=CreateBlueGreenDeployment',
    '/#Action=CreateBlueGreenDeployment',
    'POST',
  ] as const
}

export function getPostActionCreateBlueGreenDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateBlueGreenDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateBlueGreenDeployment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateBlueGreenDeployment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateBlueGreenDeployment']['post']>[1]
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
  const mutationDefaults = getPostActionCreateBlueGreenDeploymentMutationOptions<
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

export function getActionCreateCustomDBEngineVersionQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateCustomDBEngineVersion',
    '/#Action=CreateCustomDBEngineVersion',
    keyArgs,
  ] as const
}

export function getActionCreateCustomDBEngineVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>[0],
) {
  return {
    queryKey: getActionCreateCustomDBEngineVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateCustomDBEngineVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateCustomDBEngineVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateCustomDBEngineVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateCustomDBEngineVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateCustomDBEngineVersion'].get({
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

export function getPostActionCreateCustomDBEngineVersionMutationKey() {
  return [
    '#Action=CreateCustomDBEngineVersion',
    '/#Action=CreateCustomDBEngineVersion',
    'POST',
  ] as const
}

export function getPostActionCreateCustomDBEngineVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCustomDBEngineVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCustomDBEngineVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateCustomDBEngineVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCustomDBEngineVersion']['post']>[1]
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
  const mutationDefaults = getPostActionCreateCustomDBEngineVersionMutationOptions<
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

export function getActionCreateDBInstanceReadReplicaQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateDBInstanceReadReplica',
    '/#Action=CreateDBInstanceReadReplica',
    keyArgs,
  ] as const
}

export function getActionCreateDBInstanceReadReplicaQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBInstanceReadReplicaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBInstanceReadReplica'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBInstanceReadReplica<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBInstanceReadReplicaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBInstanceReadReplicaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBInstanceReadReplica'].get({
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

export function getPostActionCreateDBInstanceReadReplicaMutationKey() {
  return [
    '#Action=CreateDBInstanceReadReplica',
    '/#Action=CreateDBInstanceReadReplica',
    'POST',
  ] as const
}

export function getPostActionCreateDBInstanceReadReplicaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBInstanceReadReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBInstanceReadReplica'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBInstanceReadReplica<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBInstanceReadReplica']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBInstanceReadReplicaMutationOptions<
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

export function getActionCreateDBProxyQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBProxy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBProxy', '/#Action=CreateDBProxy', keyArgs] as const
}

export function getActionCreateDBProxyQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBProxy']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBProxyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBProxy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBProxy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBProxy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBProxyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBProxy'].get({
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

export function getPostActionCreateDBProxyMutationKey() {
  return ['#Action=CreateDBProxy', '/#Action=CreateDBProxy', 'POST'] as const
}

export function getPostActionCreateDBProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBProxy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBProxy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBProxy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBProxy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBProxy']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBProxy']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBProxyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateDBProxyEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBProxyEndpoint', '/#Action=CreateDBProxyEndpoint', keyArgs] as const
}

export function getActionCreateDBProxyEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBProxyEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBProxyEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBProxyEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBProxyEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBProxyEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBProxyEndpoint'].get({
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

export function getPostActionCreateDBProxyEndpointMutationKey() {
  return ['#Action=CreateDBProxyEndpoint', '/#Action=CreateDBProxyEndpoint', 'POST'] as const
}

export function getPostActionCreateDBProxyEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBProxyEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBProxyEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBProxyEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBProxyEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBProxyEndpointMutationOptions<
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

export function getActionCreateDBSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBSecurityGroup', '/#Action=CreateDBSecurityGroup', keyArgs] as const
}

export function getActionCreateDBSecurityGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBSecurityGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBSecurityGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBSecurityGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBSecurityGroup'].get({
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

export function getPostActionCreateDBSecurityGroupMutationKey() {
  return ['#Action=CreateDBSecurityGroup', '/#Action=CreateDBSecurityGroup', 'POST'] as const
}

export function getPostActionCreateDBSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSecurityGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBSecurityGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBSecurityGroupMutationOptions<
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

export function getActionCreateDBSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDBSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDBSnapshot', '/#Action=CreateDBSnapshot', keyArgs] as const
}

export function getActionCreateDBSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDBSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionCreateDBSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDBSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDBSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDBSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDBSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDBSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDBSnapshot'].get({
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

export function getPostActionCreateDBSnapshotMutationKey() {
  return ['#Action=CreateDBSnapshot', '/#Action=CreateDBSnapshot', 'POST'] as const
}

export function getPostActionCreateDBSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDBSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDBSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDBSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDBSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDBSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDBSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDBSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDBSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDBSnapshotMutationOptions<TError, TOnMutateResult>()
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

export function getActionCreateOptionGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateOptionGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateOptionGroup', '/#Action=CreateOptionGroup', keyArgs] as const
}

export function getActionCreateOptionGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateOptionGroup']['get']>[0],
) {
  return {
    queryKey: getActionCreateOptionGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateOptionGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateOptionGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateOptionGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateOptionGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateOptionGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateOptionGroup'].get({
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

export function getPostActionCreateOptionGroupMutationKey() {
  return ['#Action=CreateOptionGroup', '/#Action=CreateOptionGroup', 'POST'] as const
}

export function getPostActionCreateOptionGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateOptionGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateOptionGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateOptionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateOptionGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateOptionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateOptionGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateOptionGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateOptionGroup']['post']>[1]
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
  const mutationDefaults = getPostActionCreateOptionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteBlueGreenDeploymentQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteBlueGreenDeployment',
    '/#Action=DeleteBlueGreenDeployment',
    keyArgs,
  ] as const
}

export function getActionDeleteBlueGreenDeploymentQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>[0],
) {
  return {
    queryKey: getActionDeleteBlueGreenDeploymentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteBlueGreenDeployment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteBlueGreenDeployment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteBlueGreenDeploymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteBlueGreenDeploymentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteBlueGreenDeployment'].get({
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

export function getPostActionDeleteBlueGreenDeploymentMutationKey() {
  return [
    '#Action=DeleteBlueGreenDeployment',
    '/#Action=DeleteBlueGreenDeployment',
    'POST',
  ] as const
}

export function getPostActionDeleteBlueGreenDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteBlueGreenDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteBlueGreenDeployment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteBlueGreenDeployment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteBlueGreenDeployment']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteBlueGreenDeploymentMutationOptions<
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

export function getActionDeleteCustomDBEngineVersionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteCustomDBEngineVersion',
    '/#Action=DeleteCustomDBEngineVersion',
    keyArgs,
  ] as const
}

export function getActionDeleteCustomDBEngineVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>[0],
) {
  return {
    queryKey: getActionDeleteCustomDBEngineVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteCustomDBEngineVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteCustomDBEngineVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteCustomDBEngineVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteCustomDBEngineVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteCustomDBEngineVersion'].get({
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

export function getPostActionDeleteCustomDBEngineVersionMutationKey() {
  return [
    '#Action=DeleteCustomDBEngineVersion',
    '/#Action=DeleteCustomDBEngineVersion',
    'POST',
  ] as const
}

export function getPostActionDeleteCustomDBEngineVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCustomDBEngineVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCustomDBEngineVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteCustomDBEngineVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCustomDBEngineVersion']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteCustomDBEngineVersionMutationOptions<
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

export function getActionDeleteDBClusterAutomatedBackupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteDBClusterAutomatedBackup',
    '/#Action=DeleteDBClusterAutomatedBackup',
    keyArgs,
  ] as const
}

export function getActionDeleteDBClusterAutomatedBackupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBClusterAutomatedBackupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBClusterAutomatedBackup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBClusterAutomatedBackup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBClusterAutomatedBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBClusterAutomatedBackupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBClusterAutomatedBackup'].get({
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

export function getPostActionDeleteDBClusterAutomatedBackupMutationKey() {
  return [
    '#Action=DeleteDBClusterAutomatedBackup',
    '/#Action=DeleteDBClusterAutomatedBackup',
    'POST',
  ] as const
}

export function getPostActionDeleteDBClusterAutomatedBackupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBClusterAutomatedBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBClusterAutomatedBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBClusterAutomatedBackup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DeleteDBClusterAutomatedBackup']['post']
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
  const mutationDefaults = getPostActionDeleteDBClusterAutomatedBackupMutationOptions<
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

export function getActionDeleteDBInstanceAutomatedBackupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteDBInstanceAutomatedBackup',
    '/#Action=DeleteDBInstanceAutomatedBackup',
    keyArgs,
  ] as const
}

export function getActionDeleteDBInstanceAutomatedBackupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBInstanceAutomatedBackupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBInstanceAutomatedBackup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBInstanceAutomatedBackup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBInstanceAutomatedBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBInstanceAutomatedBackupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBInstanceAutomatedBackup'].get({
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

export function getPostActionDeleteDBInstanceAutomatedBackupMutationKey() {
  return [
    '#Action=DeleteDBInstanceAutomatedBackup',
    '/#Action=DeleteDBInstanceAutomatedBackup',
    'POST',
  ] as const
}

export function getPostActionDeleteDBInstanceAutomatedBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBInstanceAutomatedBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBInstanceAutomatedBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBInstanceAutomatedBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DeleteDBInstanceAutomatedBackup']['post']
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
  const mutationDefaults = getPostActionDeleteDBInstanceAutomatedBackupMutationOptions<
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

export function getActionDeleteDBProxyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBProxy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBProxy', '/#Action=DeleteDBProxy', keyArgs] as const
}

export function getActionDeleteDBProxyQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBProxy']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBProxyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBProxy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBProxy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBProxy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBProxyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBProxy'].get({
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

export function getPostActionDeleteDBProxyMutationKey() {
  return ['#Action=DeleteDBProxy', '/#Action=DeleteDBProxy', 'POST'] as const
}

export function getPostActionDeleteDBProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBProxy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBProxy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBProxy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBProxy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBProxy']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBProxy']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBProxyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteDBProxyEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBProxyEndpoint', '/#Action=DeleteDBProxyEndpoint', keyArgs] as const
}

export function getActionDeleteDBProxyEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBProxyEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBProxyEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBProxyEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBProxyEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBProxyEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBProxyEndpoint'].get({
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

export function getPostActionDeleteDBProxyEndpointMutationKey() {
  return ['#Action=DeleteDBProxyEndpoint', '/#Action=DeleteDBProxyEndpoint', 'POST'] as const
}

export function getPostActionDeleteDBProxyEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBProxyEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBProxyEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBProxyEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBProxyEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBProxyEndpointMutationOptions<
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

export function getActionDeleteDBSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBSecurityGroup', '/#Action=DeleteDBSecurityGroup', keyArgs] as const
}

export function getActionDeleteDBSecurityGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBSecurityGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBSecurityGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBSecurityGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBSecurityGroup'].get({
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

export function getPostActionDeleteDBSecurityGroupMutationKey() {
  return ['#Action=DeleteDBSecurityGroup', '/#Action=DeleteDBSecurityGroup', 'POST'] as const
}

export function getPostActionDeleteDBSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBSecurityGroup']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBSecurityGroupMutationOptions<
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

export function getActionDeleteDBSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDBSnapshot', '/#Action=DeleteDBSnapshot', keyArgs] as const
}

export function getActionDeleteDBSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDBSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDBSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDBSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDBSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDBSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDBSnapshot'].get({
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

export function getPostActionDeleteDBSnapshotMutationKey() {
  return ['#Action=DeleteDBSnapshot', '/#Action=DeleteDBSnapshot', 'POST'] as const
}

export function getPostActionDeleteDBSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDBSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDBSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDBSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDBSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDBSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDBSnapshotMutationOptions<TError, TOnMutateResult>()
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

export function getActionDeleteOptionGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteOptionGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteOptionGroup', '/#Action=DeleteOptionGroup', keyArgs] as const
}

export function getActionDeleteOptionGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteOptionGroup']['get']>[0],
) {
  return {
    queryKey: getActionDeleteOptionGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteOptionGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteOptionGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteOptionGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteOptionGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteOptionGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteOptionGroup'].get({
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

export function getPostActionDeleteOptionGroupMutationKey() {
  return ['#Action=DeleteOptionGroup', '/#Action=DeleteOptionGroup', 'POST'] as const
}

export function getPostActionDeleteOptionGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteOptionGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteOptionGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteOptionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteOptionGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteOptionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteOptionGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteOptionGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteOptionGroup']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteOptionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeregisterDBProxyTargetsQueryKey(
  options: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeregisterDBProxyTargets', '/#Action=DeregisterDBProxyTargets', keyArgs] as const
}

export function getActionDeregisterDBProxyTargetsQueryOptions(
  options: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>[0],
) {
  return {
    queryKey: getActionDeregisterDBProxyTargetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeregisterDBProxyTargets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeregisterDBProxyTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeregisterDBProxyTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeregisterDBProxyTargetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeregisterDBProxyTargets'].get({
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

export function getPostActionDeregisterDBProxyTargetsMutationKey() {
  return ['#Action=DeregisterDBProxyTargets', '/#Action=DeregisterDBProxyTargets', 'POST'] as const
}

export function getPostActionDeregisterDBProxyTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeregisterDBProxyTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeregisterDBProxyTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeregisterDBProxyTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeregisterDBProxyTargets']['post']>[1]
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
  const mutationDefaults = getPostActionDeregisterDBProxyTargetsMutationOptions<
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

export function getActionDescribeAccountAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeAccountAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0],
) {
  return {
    queryKey: getActionDescribeAccountAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeAccountAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeAccountAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeAccountAttributes'].get({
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

export function getPostActionDescribeAccountAttributesMutationKey() {
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeAccountAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAccountAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeAccountAttributesMutationOptions<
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

export function getActionDescribeBlueGreenDeploymentsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeBlueGreenDeployments',
    '/#Action=DescribeBlueGreenDeployments',
    keyArgs,
  ] as const
}

export function getActionDescribeBlueGreenDeploymentsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>[0],
) {
  return {
    queryKey: getActionDescribeBlueGreenDeploymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeBlueGreenDeployments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeBlueGreenDeployments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeBlueGreenDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeBlueGreenDeploymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeBlueGreenDeployments'].get({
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

export function getPostActionDescribeBlueGreenDeploymentsMutationKey() {
  return [
    '#Action=DescribeBlueGreenDeployments',
    '/#Action=DescribeBlueGreenDeployments',
    'POST',
  ] as const
}

export function getPostActionDescribeBlueGreenDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeBlueGreenDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeBlueGreenDeployments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeBlueGreenDeployments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeBlueGreenDeployments']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeBlueGreenDeploymentsMutationOptions<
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

export function getActionDescribeCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeCertificates', '/#Action=DescribeCertificates', keyArgs] as const
}

export function getActionDescribeCertificatesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeCertificates']['get']>[0],
) {
  return {
    queryKey: getActionDescribeCertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeCertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeCertificates'].get({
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

export function getPostActionDescribeCertificatesMutationKey() {
  return ['#Action=DescribeCertificates', '/#Action=DescribeCertificates', 'POST'] as const
}

export function getPostActionDescribeCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCertificates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCertificates']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCertificates']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeCertificatesMutationOptions<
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

export function getActionDescribeDBClusterAutomatedBackupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterAutomatedBackups',
    '/#Action=DescribeDBClusterAutomatedBackups',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterAutomatedBackupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterAutomatedBackupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterAutomatedBackups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterAutomatedBackups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>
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
              ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterAutomatedBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterAutomatedBackupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterAutomatedBackups'].get({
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

export function getPostActionDescribeDBClusterAutomatedBackupsMutationKey() {
  return [
    '#Action=DescribeDBClusterAutomatedBackups',
    '/#Action=DescribeDBClusterAutomatedBackups',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterAutomatedBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterAutomatedBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterAutomatedBackups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterAutomatedBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>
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
              ReturnType<(typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeDBClusterAutomatedBackups']['post']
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
  const mutationDefaults = getPostActionDescribeDBClusterAutomatedBackupsMutationOptions<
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

export function getActionDescribeDBClusterBacktracksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBClusterBacktracks',
    '/#Action=DescribeDBClusterBacktracks',
    keyArgs,
  ] as const
}

export function getActionDescribeDBClusterBacktracksQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBClusterBacktracksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBClusterBacktracks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBClusterBacktracks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBClusterBacktracksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBClusterBacktracksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBClusterBacktracks'].get({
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

export function getPostActionDescribeDBClusterBacktracksMutationKey() {
  return [
    '#Action=DescribeDBClusterBacktracks',
    '/#Action=DescribeDBClusterBacktracks',
    'POST',
  ] as const
}

export function getPostActionDescribeDBClusterBacktracksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBClusterBacktracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBClusterBacktracks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBClusterBacktracks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBClusterBacktracks']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBClusterBacktracksMutationOptions<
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

export function getActionDescribeDBInstanceAutomatedBackupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBInstanceAutomatedBackups',
    '/#Action=DescribeDBInstanceAutomatedBackups',
    keyArgs,
  ] as const
}

export function getActionDescribeDBInstanceAutomatedBackupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBInstanceAutomatedBackupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBInstanceAutomatedBackups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBInstanceAutomatedBackups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>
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
              ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBInstanceAutomatedBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBInstanceAutomatedBackupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBInstanceAutomatedBackups'].get({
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

export function getPostActionDescribeDBInstanceAutomatedBackupsMutationKey() {
  return [
    '#Action=DescribeDBInstanceAutomatedBackups',
    '/#Action=DescribeDBInstanceAutomatedBackups',
    'POST',
  ] as const
}

export function getPostActionDescribeDBInstanceAutomatedBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBInstanceAutomatedBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBInstanceAutomatedBackups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBInstanceAutomatedBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>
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
              ReturnType<(typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeDBInstanceAutomatedBackups']['post']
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
  const mutationDefaults = getPostActionDescribeDBInstanceAutomatedBackupsMutationOptions<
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

export function getActionDescribeDBLogFilesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBLogFiles', '/#Action=DescribeDBLogFiles', keyArgs] as const
}

export function getActionDescribeDBLogFilesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBLogFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBLogFiles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBLogFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBLogFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBLogFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBLogFiles'].get({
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

export function getPostActionDescribeDBLogFilesMutationKey() {
  return ['#Action=DescribeDBLogFiles', '/#Action=DescribeDBLogFiles', 'POST'] as const
}

export function getPostActionDescribeDBLogFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBLogFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBLogFiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBLogFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBLogFiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBLogFiles']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBLogFilesMutationOptions<TError, TOnMutateResult>()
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

export function getActionDescribeDBProxiesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBProxies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBProxies', '/#Action=DescribeDBProxies', keyArgs] as const
}

export function getActionDescribeDBProxiesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBProxies']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBProxiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBProxies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBProxies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBProxiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBProxies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBProxiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBProxies'].get({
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

export function getPostActionDescribeDBProxiesMutationKey() {
  return ['#Action=DescribeDBProxies', '/#Action=DescribeDBProxies', 'POST'] as const
}

export function getPostActionDescribeDBProxiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBProxies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBProxies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBProxiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBProxies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBProxies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBProxies']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBProxies']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBProxiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDBProxyEndpointsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBProxyEndpoints', '/#Action=DescribeDBProxyEndpoints', keyArgs] as const
}

export function getActionDescribeDBProxyEndpointsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBProxyEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBProxyEndpoints'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBProxyEndpoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBProxyEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBProxyEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBProxyEndpoints'].get({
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

export function getPostActionDescribeDBProxyEndpointsMutationKey() {
  return ['#Action=DescribeDBProxyEndpoints', '/#Action=DescribeDBProxyEndpoints', 'POST'] as const
}

export function getPostActionDescribeDBProxyEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBProxyEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBProxyEndpoints'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBProxyEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBProxyEndpoints']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBProxyEndpointsMutationOptions<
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

export function getActionDescribeDBProxyTargetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBProxyTargetGroups',
    '/#Action=DescribeDBProxyTargetGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeDBProxyTargetGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBProxyTargetGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBProxyTargetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBProxyTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBProxyTargetGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBProxyTargetGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBProxyTargetGroups'].get({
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

export function getPostActionDescribeDBProxyTargetGroupsMutationKey() {
  return [
    '#Action=DescribeDBProxyTargetGroups',
    '/#Action=DescribeDBProxyTargetGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeDBProxyTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBProxyTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBProxyTargetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBProxyTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBProxyTargetGroups']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBProxyTargetGroupsMutationOptions<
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

export function getActionDescribeDBProxyTargetsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBProxyTargets', '/#Action=DescribeDBProxyTargets', keyArgs] as const
}

export function getActionDescribeDBProxyTargetsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBProxyTargetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBProxyTargets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBProxyTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBProxyTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBProxyTargetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBProxyTargets'].get({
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

export function getPostActionDescribeDBProxyTargetsMutationKey() {
  return ['#Action=DescribeDBProxyTargets', '/#Action=DescribeDBProxyTargets', 'POST'] as const
}

export function getPostActionDescribeDBProxyTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBProxyTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBProxyTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBProxyTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBProxyTargets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBProxyTargets']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBProxyTargetsMutationOptions<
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

export function getActionDescribeDBSecurityGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBSecurityGroups', '/#Action=DescribeDBSecurityGroups', keyArgs] as const
}

export function getActionDescribeDBSecurityGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBSecurityGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBSecurityGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBSecurityGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBSecurityGroups'].get({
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

export function getPostActionDescribeDBSecurityGroupsMutationKey() {
  return ['#Action=DescribeDBSecurityGroups', '/#Action=DescribeDBSecurityGroups', 'POST'] as const
}

export function getPostActionDescribeDBSecurityGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBSecurityGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBSecurityGroups']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBSecurityGroupsMutationOptions<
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

export function getActionDescribeDBSnapshotAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDBSnapshotAttributes',
    '/#Action=DescribeDBSnapshotAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeDBSnapshotAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBSnapshotAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBSnapshotAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBSnapshotAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBSnapshotAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBSnapshotAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBSnapshotAttributes'].get({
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

export function getPostActionDescribeDBSnapshotAttributesMutationKey() {
  return [
    '#Action=DescribeDBSnapshotAttributes',
    '/#Action=DescribeDBSnapshotAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeDBSnapshotAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBSnapshotAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBSnapshotAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBSnapshotAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBSnapshotAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBSnapshotAttributesMutationOptions<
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

export function getActionDescribeDBSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDBSnapshots', '/#Action=DescribeDBSnapshots', keyArgs] as const
}

export function getActionDescribeDBSnapshotsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['get']>[0],
) {
  return {
    queryKey: getActionDescribeDBSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeDBSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeDBSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeDBSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeDBSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeDBSnapshots'].get({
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

export function getPostActionDescribeDBSnapshotsMutationKey() {
  return ['#Action=DescribeDBSnapshots', '/#Action=DescribeDBSnapshots', 'POST'] as const
}

export function getPostActionDescribeDBSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDBSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDBSnapshots'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDBSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeDBSnapshots']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDBSnapshots']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeDBSnapshotsMutationOptions<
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

export function getActionDescribeExportTasksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeExportTasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeExportTasks', '/#Action=DescribeExportTasks', keyArgs] as const
}

export function getActionDescribeExportTasksQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeExportTasks']['get']>[0],
) {
  return {
    queryKey: getActionDescribeExportTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeExportTasks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeExportTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeExportTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeExportTasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeExportTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeExportTasks'].get({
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

export function getPostActionDescribeExportTasksMutationKey() {
  return ['#Action=DescribeExportTasks', '/#Action=DescribeExportTasks', 'POST'] as const
}

export function getPostActionDescribeExportTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeExportTasks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeExportTasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeExportTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeExportTasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeExportTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeExportTasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeExportTasks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeExportTasks']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeExportTasksMutationOptions<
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

export function getActionDescribeOptionGroupOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeOptionGroupOptions',
    '/#Action=DescribeOptionGroupOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeOptionGroupOptionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>[0],
) {
  return {
    queryKey: getActionDescribeOptionGroupOptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeOptionGroupOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeOptionGroupOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeOptionGroupOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeOptionGroupOptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeOptionGroupOptions'].get({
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

export function getPostActionDescribeOptionGroupOptionsMutationKey() {
  return [
    '#Action=DescribeOptionGroupOptions',
    '/#Action=DescribeOptionGroupOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeOptionGroupOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeOptionGroupOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeOptionGroupOptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeOptionGroupOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeOptionGroupOptions']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeOptionGroupOptionsMutationOptions<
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

export function getActionDescribeOptionGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeOptionGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeOptionGroups', '/#Action=DescribeOptionGroups', keyArgs] as const
}

export function getActionDescribeOptionGroupsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeOptionGroups']['get']>[0],
) {
  return {
    queryKey: getActionDescribeOptionGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeOptionGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeOptionGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeOptionGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOptionGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeOptionGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeOptionGroups'].get({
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

export function getPostActionDescribeOptionGroupsMutationKey() {
  return ['#Action=DescribeOptionGroups', '/#Action=DescribeOptionGroups', 'POST'] as const
}

export function getPostActionDescribeOptionGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeOptionGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOptionGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeOptionGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeOptionGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeOptionGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeOptionGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeOptionGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeOptionGroups']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeOptionGroupsMutationOptions<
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

export function getActionDescribeReservedDBInstancesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedDBInstances',
    '/#Action=DescribeReservedDBInstances',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedDBInstancesQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['get']>[0],
) {
  return {
    queryKey: getActionDescribeReservedDBInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeReservedDBInstances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeReservedDBInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeReservedDBInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeReservedDBInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeReservedDBInstances'].get({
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

export function getPostActionDescribeReservedDBInstancesMutationKey() {
  return [
    '#Action=DescribeReservedDBInstances',
    '/#Action=DescribeReservedDBInstances',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedDBInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedDBInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedDBInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReservedDBInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReservedDBInstances']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeReservedDBInstancesMutationOptions<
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

export function getActionDescribeReservedDBInstancesOfferingsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedDBInstancesOfferings',
    '/#Action=DescribeReservedDBInstancesOfferings',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedDBInstancesOfferingsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>[0],
) {
  return {
    queryKey: getActionDescribeReservedDBInstancesOfferingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeReservedDBInstancesOfferings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeReservedDBInstancesOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>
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
              ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeReservedDBInstancesOfferingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeReservedDBInstancesOfferingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeReservedDBInstancesOfferings'].get({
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

export function getPostActionDescribeReservedDBInstancesOfferingsMutationKey() {
  return [
    '#Action=DescribeReservedDBInstancesOfferings',
    '/#Action=DescribeReservedDBInstancesOfferings',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedDBInstancesOfferingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedDBInstancesOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedDBInstancesOfferings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReservedDBInstancesOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']>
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
              ReturnType<(typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeReservedDBInstancesOfferings']['post']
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
  const mutationDefaults = getPostActionDescribeReservedDBInstancesOfferingsMutationOptions<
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

export function getActionDescribeSourceRegionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSourceRegions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeSourceRegions', '/#Action=DescribeSourceRegions', keyArgs] as const
}

export function getActionDescribeSourceRegionsQueryOptions(
  options: Parameters<(typeof client)['#Action=DescribeSourceRegions']['get']>[0],
) {
  return {
    queryKey: getActionDescribeSourceRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DescribeSourceRegions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDescribeSourceRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDescribeSourceRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSourceRegions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDescribeSourceRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DescribeSourceRegions'].get({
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

export function getPostActionDescribeSourceRegionsMutationKey() {
  return ['#Action=DescribeSourceRegions', '/#Action=DescribeSourceRegions', 'POST'] as const
}

export function getPostActionDescribeSourceRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSourceRegions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSourceRegions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSourceRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSourceRegions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeSourceRegions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeSourceRegions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeSourceRegions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeSourceRegions']['post']>[1]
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
  const mutationDefaults = getPostActionDescribeSourceRegionsMutationOptions<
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

export function getActionDownloadDBLogFilePortionQueryKey(
  options: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DownloadDBLogFilePortion', '/#Action=DownloadDBLogFilePortion', keyArgs] as const
}

export function getActionDownloadDBLogFilePortionQueryOptions(
  options: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>[0],
) {
  return {
    queryKey: getActionDownloadDBLogFilePortionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DownloadDBLogFilePortion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDownloadDBLogFilePortion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDownloadDBLogFilePortionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDownloadDBLogFilePortionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DownloadDBLogFilePortion'].get({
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

export function getPostActionDownloadDBLogFilePortionMutationKey() {
  return ['#Action=DownloadDBLogFilePortion', '/#Action=DownloadDBLogFilePortion', 'POST'] as const
}

export function getPostActionDownloadDBLogFilePortionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDownloadDBLogFilePortionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DownloadDBLogFilePortion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDownloadDBLogFilePortion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>[0]
            options: Parameters<(typeof client)['#Action=DownloadDBLogFilePortion']['post']>[1]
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
  const mutationDefaults = getPostActionDownloadDBLogFilePortionMutationOptions<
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

export function getActionModifyActivityStreamQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyActivityStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyActivityStream', '/#Action=ModifyActivityStream', keyArgs] as const
}

export function getActionModifyActivityStreamQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyActivityStream']['get']>[0],
) {
  return {
    queryKey: getActionModifyActivityStreamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyActivityStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyActivityStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyActivityStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyActivityStream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyActivityStreamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyActivityStream'].get({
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

export function getPostActionModifyActivityStreamMutationKey() {
  return ['#Action=ModifyActivityStream', '/#Action=ModifyActivityStream', 'POST'] as const
}

export function getPostActionModifyActivityStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyActivityStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyActivityStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyActivityStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyActivityStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyActivityStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyActivityStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyActivityStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyActivityStream']['post']>[1]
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
  const mutationDefaults = getPostActionModifyActivityStreamMutationOptions<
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

export function getActionModifyCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyCertificates', '/#Action=ModifyCertificates', keyArgs] as const
}

export function getActionModifyCertificatesQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyCertificates']['get']>[0],
) {
  return {
    queryKey: getActionModifyCertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyCertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyCertificates'].get({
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

export function getPostActionModifyCertificatesMutationKey() {
  return ['#Action=ModifyCertificates', '/#Action=ModifyCertificates', 'POST'] as const
}

export function getPostActionModifyCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCertificates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCertificates']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCertificates']['post']>[1]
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
  const mutationDefaults = getPostActionModifyCertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyCurrentDBClusterCapacityQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyCurrentDBClusterCapacity',
    '/#Action=ModifyCurrentDBClusterCapacity',
    keyArgs,
  ] as const
}

export function getActionModifyCurrentDBClusterCapacityQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>[0],
) {
  return {
    queryKey: getActionModifyCurrentDBClusterCapacityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyCurrentDBClusterCapacity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyCurrentDBClusterCapacity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyCurrentDBClusterCapacityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyCurrentDBClusterCapacityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyCurrentDBClusterCapacity'].get({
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

export function getPostActionModifyCurrentDBClusterCapacityMutationKey() {
  return [
    '#Action=ModifyCurrentDBClusterCapacity',
    '/#Action=ModifyCurrentDBClusterCapacity',
    'POST',
  ] as const
}

export function getPostActionModifyCurrentDBClusterCapacityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCurrentDBClusterCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCurrentDBClusterCapacity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyCurrentDBClusterCapacity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ModifyCurrentDBClusterCapacity']['post']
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
  const mutationDefaults = getPostActionModifyCurrentDBClusterCapacityMutationOptions<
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

export function getActionModifyCustomDBEngineVersionQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyCustomDBEngineVersion',
    '/#Action=ModifyCustomDBEngineVersion',
    keyArgs,
  ] as const
}

export function getActionModifyCustomDBEngineVersionQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>[0],
) {
  return {
    queryKey: getActionModifyCustomDBEngineVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyCustomDBEngineVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyCustomDBEngineVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyCustomDBEngineVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyCustomDBEngineVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyCustomDBEngineVersion'].get({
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

export function getPostActionModifyCustomDBEngineVersionMutationKey() {
  return [
    '#Action=ModifyCustomDBEngineVersion',
    '/#Action=ModifyCustomDBEngineVersion',
    'POST',
  ] as const
}

export function getPostActionModifyCustomDBEngineVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCustomDBEngineVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCustomDBEngineVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyCustomDBEngineVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCustomDBEngineVersion']['post']>[1]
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
  const mutationDefaults = getPostActionModifyCustomDBEngineVersionMutationOptions<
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

export function getActionModifyDBProxyQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBProxy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBProxy', '/#Action=ModifyDBProxy', keyArgs] as const
}

export function getActionModifyDBProxyQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBProxy']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBProxyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBProxy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBProxy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBProxy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBProxyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBProxy'].get({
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

export function getPostActionModifyDBProxyMutationKey() {
  return ['#Action=ModifyDBProxy', '/#Action=ModifyDBProxy', 'POST'] as const
}

export function getPostActionModifyDBProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBProxy']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBProxy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBProxy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBProxy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBProxy']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBProxy']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBProxyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyDBProxyEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBProxyEndpoint', '/#Action=ModifyDBProxyEndpoint', keyArgs] as const
}

export function getActionModifyDBProxyEndpointQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBProxyEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBProxyEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBProxyEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBProxyEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBProxyEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBProxyEndpoint'].get({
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

export function getPostActionModifyDBProxyEndpointMutationKey() {
  return ['#Action=ModifyDBProxyEndpoint', '/#Action=ModifyDBProxyEndpoint', 'POST'] as const
}

export function getPostActionModifyDBProxyEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBProxyEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBProxyEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBProxyEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBProxyEndpoint']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBProxyEndpointMutationOptions<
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

export function getActionModifyDBProxyTargetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBProxyTargetGroup', '/#Action=ModifyDBProxyTargetGroup', keyArgs] as const
}

export function getActionModifyDBProxyTargetGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBProxyTargetGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBProxyTargetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBProxyTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBProxyTargetGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBProxyTargetGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBProxyTargetGroup'].get({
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

export function getPostActionModifyDBProxyTargetGroupMutationKey() {
  return ['#Action=ModifyDBProxyTargetGroup', '/#Action=ModifyDBProxyTargetGroup', 'POST'] as const
}

export function getPostActionModifyDBProxyTargetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBProxyTargetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBProxyTargetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBProxyTargetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBProxyTargetGroup']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBProxyTargetGroupMutationOptions<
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

export function getActionModifyDBSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyDBSnapshot', '/#Action=ModifyDBSnapshot', keyArgs] as const
}

export function getActionModifyDBSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBSnapshot'].get({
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

export function getPostActionModifyDBSnapshotMutationKey() {
  return ['#Action=ModifyDBSnapshot', '/#Action=ModifyDBSnapshot', 'POST'] as const
}

export function getPostActionModifyDBSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBSnapshot']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyDBSnapshotAttributeQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyDBSnapshotAttribute',
    '/#Action=ModifyDBSnapshotAttribute',
    keyArgs,
  ] as const
}

export function getActionModifyDBSnapshotAttributeQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>[0],
) {
  return {
    queryKey: getActionModifyDBSnapshotAttributeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyDBSnapshotAttribute'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyDBSnapshotAttribute<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyDBSnapshotAttributeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyDBSnapshotAttributeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyDBSnapshotAttribute'].get({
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

export function getPostActionModifyDBSnapshotAttributeMutationKey() {
  return [
    '#Action=ModifyDBSnapshotAttribute',
    '/#Action=ModifyDBSnapshotAttribute',
    'POST',
  ] as const
}

export function getPostActionModifyDBSnapshotAttributeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyDBSnapshotAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyDBSnapshotAttribute'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyDBSnapshotAttribute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyDBSnapshotAttribute']['post']>[1]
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
  const mutationDefaults = getPostActionModifyDBSnapshotAttributeMutationOptions<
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

export function getActionModifyOptionGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyOptionGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyOptionGroup', '/#Action=ModifyOptionGroup', keyArgs] as const
}

export function getActionModifyOptionGroupQueryOptions(
  options: Parameters<(typeof client)['#Action=ModifyOptionGroup']['get']>[0],
) {
  return {
    queryKey: getActionModifyOptionGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ModifyOptionGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionModifyOptionGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionModifyOptionGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyOptionGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionModifyOptionGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ModifyOptionGroup'].get({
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

export function getPostActionModifyOptionGroupMutationKey() {
  return ['#Action=ModifyOptionGroup', '/#Action=ModifyOptionGroup', 'POST'] as const
}

export function getPostActionModifyOptionGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyOptionGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyOptionGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyOptionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyOptionGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyOptionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyOptionGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyOptionGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyOptionGroup']['post']>[1]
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
  const mutationDefaults = getPostActionModifyOptionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPromoteReadReplicaQueryKey(
  options: Parameters<(typeof client)['#Action=PromoteReadReplica']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PromoteReadReplica', '/#Action=PromoteReadReplica', keyArgs] as const
}

export function getActionPromoteReadReplicaQueryOptions(
  options: Parameters<(typeof client)['#Action=PromoteReadReplica']['get']>[0],
) {
  return {
    queryKey: getActionPromoteReadReplicaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PromoteReadReplica'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPromoteReadReplica<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPromoteReadReplicaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PromoteReadReplica']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPromoteReadReplicaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PromoteReadReplica'].get({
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

export function getPostActionPromoteReadReplicaMutationKey() {
  return ['#Action=PromoteReadReplica', '/#Action=PromoteReadReplica', 'POST'] as const
}

export function getPostActionPromoteReadReplicaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PromoteReadReplica']['post']>[0]
      options: Parameters<(typeof client)['#Action=PromoteReadReplica']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPromoteReadReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PromoteReadReplica'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPromoteReadReplica<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PromoteReadReplica']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PromoteReadReplica']['post']>[0]
            options: Parameters<(typeof client)['#Action=PromoteReadReplica']['post']>[1]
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
  const mutationDefaults = getPostActionPromoteReadReplicaMutationOptions<TError, TOnMutateResult>()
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

export function getActionPurchaseReservedDBInstancesOfferingQueryKey(
  options: Parameters<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PurchaseReservedDBInstancesOffering',
    '/#Action=PurchaseReservedDBInstancesOffering',
    keyArgs,
  ] as const
}

export function getActionPurchaseReservedDBInstancesOfferingQueryOptions(
  options: Parameters<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>[0],
) {
  return {
    queryKey: getActionPurchaseReservedDBInstancesOfferingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PurchaseReservedDBInstancesOffering'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPurchaseReservedDBInstancesOffering<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>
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
              ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPurchaseReservedDBInstancesOfferingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPurchaseReservedDBInstancesOfferingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PurchaseReservedDBInstancesOffering'].get({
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

export function getPostActionPurchaseReservedDBInstancesOfferingMutationKey() {
  return [
    '#Action=PurchaseReservedDBInstancesOffering',
    '/#Action=PurchaseReservedDBInstancesOffering',
    'POST',
  ] as const
}

export function getPostActionPurchaseReservedDBInstancesOfferingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPurchaseReservedDBInstancesOfferingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PurchaseReservedDBInstancesOffering'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPurchaseReservedDBInstancesOffering<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>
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
              ReturnType<(typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=PurchaseReservedDBInstancesOffering']['post']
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
  const mutationDefaults = getPostActionPurchaseReservedDBInstancesOfferingMutationOptions<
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

export function getActionRebootDBClusterQueryKey(
  options: Parameters<(typeof client)['#Action=RebootDBCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebootDBCluster', '/#Action=RebootDBCluster', keyArgs] as const
}

export function getActionRebootDBClusterQueryOptions(
  options: Parameters<(typeof client)['#Action=RebootDBCluster']['get']>[0],
) {
  return {
    queryKey: getActionRebootDBClusterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RebootDBCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRebootDBCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRebootDBClusterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebootDBCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRebootDBClusterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RebootDBCluster'].get({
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

export function getPostActionRebootDBClusterMutationKey() {
  return ['#Action=RebootDBCluster', '/#Action=RebootDBCluster', 'POST'] as const
}

export function getPostActionRebootDBClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebootDBCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebootDBCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebootDBClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebootDBCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRebootDBCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootDBCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RebootDBCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=RebootDBCluster']['post']>[1]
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
  const mutationDefaults = getPostActionRebootDBClusterMutationOptions<TError, TOnMutateResult>()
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

export function getActionRegisterDBProxyTargetsQueryKey(
  options: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RegisterDBProxyTargets', '/#Action=RegisterDBProxyTargets', keyArgs] as const
}

export function getActionRegisterDBProxyTargetsQueryOptions(
  options: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['get']>[0],
) {
  return {
    queryKey: getActionRegisterDBProxyTargetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RegisterDBProxyTargets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRegisterDBProxyTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRegisterDBProxyTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRegisterDBProxyTargetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RegisterDBProxyTargets'].get({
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

export function getPostActionRegisterDBProxyTargetsMutationKey() {
  return ['#Action=RegisterDBProxyTargets', '/#Action=RegisterDBProxyTargets', 'POST'] as const
}

export function getPostActionRegisterDBProxyTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRegisterDBProxyTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RegisterDBProxyTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRegisterDBProxyTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RegisterDBProxyTargets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['post']>[0]
            options: Parameters<(typeof client)['#Action=RegisterDBProxyTargets']['post']>[1]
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
  const mutationDefaults = getPostActionRegisterDBProxyTargetsMutationOptions<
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

export function getActionRemoveRoleFromDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveRoleFromDBInstance', '/#Action=RemoveRoleFromDBInstance', keyArgs] as const
}

export function getActionRemoveRoleFromDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionRemoveRoleFromDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RemoveRoleFromDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRemoveRoleFromDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRemoveRoleFromDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRemoveRoleFromDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RemoveRoleFromDBInstance'].get({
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

export function getPostActionRemoveRoleFromDBInstanceMutationKey() {
  return ['#Action=RemoveRoleFromDBInstance', '/#Action=RemoveRoleFromDBInstance', 'POST'] as const
}

export function getPostActionRemoveRoleFromDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveRoleFromDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveRoleFromDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveRoleFromDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemoveRoleFromDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionRemoveRoleFromDBInstanceMutationOptions<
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

export function getActionRestoreDBClusterFromS3QueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RestoreDBClusterFromS3', '/#Action=RestoreDBClusterFromS3', keyArgs] as const
}

export function getActionRestoreDBClusterFromS3QueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBClusterFromS3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBClusterFromS3'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBClusterFromS3<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBClusterFromS3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBClusterFromS3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBClusterFromS3'].get({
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

export function getPostActionRestoreDBClusterFromS3MutationKey() {
  return ['#Action=RestoreDBClusterFromS3', '/#Action=RestoreDBClusterFromS3', 'POST'] as const
}

export function getPostActionRestoreDBClusterFromS3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBClusterFromS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBClusterFromS3'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBClusterFromS3<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>[0]
            options: Parameters<(typeof client)['#Action=RestoreDBClusterFromS3']['post']>[1]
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
  const mutationDefaults = getPostActionRestoreDBClusterFromS3MutationOptions<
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

export function getActionRestoreDBInstanceFromDBSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreDBInstanceFromDBSnapshot',
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    keyArgs,
  ] as const
}

export function getActionRestoreDBInstanceFromDBSnapshotQueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBInstanceFromDBSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBInstanceFromDBSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBInstanceFromDBSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBInstanceFromDBSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBInstanceFromDBSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBInstanceFromDBSnapshot'].get({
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

export function getPostActionRestoreDBInstanceFromDBSnapshotMutationKey() {
  return [
    '#Action=RestoreDBInstanceFromDBSnapshot',
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    'POST',
  ] as const
}

export function getPostActionRestoreDBInstanceFromDBSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBInstanceFromDBSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBInstanceFromDBSnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBInstanceFromDBSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=RestoreDBInstanceFromDBSnapshot']['post']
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
  const mutationDefaults = getPostActionRestoreDBInstanceFromDBSnapshotMutationOptions<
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

export function getActionRestoreDBInstanceFromS3QueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RestoreDBInstanceFromS3', '/#Action=RestoreDBInstanceFromS3', keyArgs] as const
}

export function getActionRestoreDBInstanceFromS3QueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBInstanceFromS3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBInstanceFromS3'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBInstanceFromS3<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBInstanceFromS3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBInstanceFromS3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBInstanceFromS3'].get({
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

export function getPostActionRestoreDBInstanceFromS3MutationKey() {
  return ['#Action=RestoreDBInstanceFromS3', '/#Action=RestoreDBInstanceFromS3', 'POST'] as const
}

export function getPostActionRestoreDBInstanceFromS3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBInstanceFromS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBInstanceFromS3'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBInstanceFromS3<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>[0]
            options: Parameters<(typeof client)['#Action=RestoreDBInstanceFromS3']['post']>[1]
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
  const mutationDefaults = getPostActionRestoreDBInstanceFromS3MutationOptions<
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

export function getActionRestoreDBInstanceToPointInTimeQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreDBInstanceToPointInTime',
    '/#Action=RestoreDBInstanceToPointInTime',
    keyArgs,
  ] as const
}

export function getActionRestoreDBInstanceToPointInTimeQueryOptions(
  options: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>[0],
) {
  return {
    queryKey: getActionRestoreDBInstanceToPointInTimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RestoreDBInstanceToPointInTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRestoreDBInstanceToPointInTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRestoreDBInstanceToPointInTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRestoreDBInstanceToPointInTimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RestoreDBInstanceToPointInTime'].get({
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

export function getPostActionRestoreDBInstanceToPointInTimeMutationKey() {
  return [
    '#Action=RestoreDBInstanceToPointInTime',
    '/#Action=RestoreDBInstanceToPointInTime',
    'POST',
  ] as const
}

export function getPostActionRestoreDBInstanceToPointInTimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreDBInstanceToPointInTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreDBInstanceToPointInTime'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreDBInstanceToPointInTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=RestoreDBInstanceToPointInTime']['post']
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
  const mutationDefaults = getPostActionRestoreDBInstanceToPointInTimeMutationOptions<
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

export function getActionRevokeDBSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RevokeDBSecurityGroupIngress',
    '/#Action=RevokeDBSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionRevokeDBSecurityGroupIngressQueryOptions(
  options: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>[0],
) {
  return {
    queryKey: getActionRevokeDBSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=RevokeDBSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRevokeDBSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRevokeDBSecurityGroupIngressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRevokeDBSecurityGroupIngressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=RevokeDBSecurityGroupIngress'].get({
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

export function getPostActionRevokeDBSecurityGroupIngressMutationKey() {
  return [
    '#Action=RevokeDBSecurityGroupIngress',
    '/#Action=RevokeDBSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionRevokeDBSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRevokeDBSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RevokeDBSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRevokeDBSecurityGroupIngress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>[0]
            options: Parameters<(typeof client)['#Action=RevokeDBSecurityGroupIngress']['post']>[1]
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
  const mutationDefaults = getPostActionRevokeDBSecurityGroupIngressMutationOptions<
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

export function getActionStartActivityStreamQueryKey(
  options: Parameters<(typeof client)['#Action=StartActivityStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartActivityStream', '/#Action=StartActivityStream', keyArgs] as const
}

export function getActionStartActivityStreamQueryOptions(
  options: Parameters<(typeof client)['#Action=StartActivityStream']['get']>[0],
) {
  return {
    queryKey: getActionStartActivityStreamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StartActivityStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartActivityStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartActivityStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartActivityStream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartActivityStreamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StartActivityStream'].get({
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

export function getPostActionStartActivityStreamMutationKey() {
  return ['#Action=StartActivityStream', '/#Action=StartActivityStream', 'POST'] as const
}

export function getPostActionStartActivityStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartActivityStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartActivityStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartActivityStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartActivityStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartActivityStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartActivityStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartActivityStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartActivityStream']['post']>[1]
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
  const mutationDefaults = getPostActionStartActivityStreamMutationOptions<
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

export function getActionStartDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=StartDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartDBInstance', '/#Action=StartDBInstance', keyArgs] as const
}

export function getActionStartDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=StartDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionStartDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StartDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StartDBInstance'].get({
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

export function getPostActionStartDBInstanceMutationKey() {
  return ['#Action=StartDBInstance', '/#Action=StartDBInstance', 'POST'] as const
}

export function getPostActionStartDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionStartDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionStartDBInstanceAutomatedBackupsReplicationQueryKey(
  options: Parameters<
    (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=StartDBInstanceAutomatedBackupsReplication',
    '/#Action=StartDBInstanceAutomatedBackupsReplication',
    keyArgs,
  ] as const
}

export function getActionStartDBInstanceAutomatedBackupsReplicationQueryOptions(
  options: Parameters<
    (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']
  >[0],
) {
  return {
    queryKey: getActionStartDBInstanceAutomatedBackupsReplicationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client[
        '#Action=StartDBInstanceAutomatedBackupsReplication'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartDBInstanceAutomatedBackupsReplication<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']>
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
              ReturnType<
                (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartDBInstanceAutomatedBackupsReplicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartDBInstanceAutomatedBackupsReplicationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          '#Action=StartDBInstanceAutomatedBackupsReplication'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionStartDBInstanceAutomatedBackupsReplicationMutationKey() {
  return [
    '#Action=StartDBInstanceAutomatedBackupsReplication',
    '/#Action=StartDBInstanceAutomatedBackupsReplication',
    'POST',
  ] as const
}

export function getPostActionStartDBInstanceAutomatedBackupsReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartDBInstanceAutomatedBackupsReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=StartDBInstanceAutomatedBackupsReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartDBInstanceAutomatedBackupsReplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']>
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
              ReturnType<
                (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=StartDBInstanceAutomatedBackupsReplication']['post']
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
  const mutationDefaults = getPostActionStartDBInstanceAutomatedBackupsReplicationMutationOptions<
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

export function getActionStartExportTaskQueryKey(
  options: Parameters<(typeof client)['#Action=StartExportTask']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartExportTask', '/#Action=StartExportTask', keyArgs] as const
}

export function getActionStartExportTaskQueryOptions(
  options: Parameters<(typeof client)['#Action=StartExportTask']['get']>[0],
) {
  return {
    queryKey: getActionStartExportTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StartExportTask'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStartExportTask<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStartExportTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartExportTask']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStartExportTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StartExportTask'].get({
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

export function getPostActionStartExportTaskMutationKey() {
  return ['#Action=StartExportTask', '/#Action=StartExportTask', 'POST'] as const
}

export function getPostActionStartExportTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartExportTask']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartExportTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartExportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartExportTask'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStartExportTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartExportTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartExportTask']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartExportTask']['post']>[1]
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
  const mutationDefaults = getPostActionStartExportTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionStopActivityStreamQueryKey(
  options: Parameters<(typeof client)['#Action=StopActivityStream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StopActivityStream', '/#Action=StopActivityStream', keyArgs] as const
}

export function getActionStopActivityStreamQueryOptions(
  options: Parameters<(typeof client)['#Action=StopActivityStream']['get']>[0],
) {
  return {
    queryKey: getActionStopActivityStreamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StopActivityStream'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStopActivityStream<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStopActivityStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopActivityStream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStopActivityStreamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StopActivityStream'].get({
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

export function getPostActionStopActivityStreamMutationKey() {
  return ['#Action=StopActivityStream', '/#Action=StopActivityStream', 'POST'] as const
}

export function getPostActionStopActivityStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StopActivityStream']['post']>[0]
      options: Parameters<(typeof client)['#Action=StopActivityStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopActivityStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StopActivityStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStopActivityStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopActivityStream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StopActivityStream']['post']>[0]
            options: Parameters<(typeof client)['#Action=StopActivityStream']['post']>[1]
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
  const mutationDefaults = getPostActionStopActivityStreamMutationOptions<TError, TOnMutateResult>()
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

export function getActionStopDBInstanceQueryKey(
  options: Parameters<(typeof client)['#Action=StopDBInstance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StopDBInstance', '/#Action=StopDBInstance', keyArgs] as const
}

export function getActionStopDBInstanceQueryOptions(
  options: Parameters<(typeof client)['#Action=StopDBInstance']['get']>[0],
) {
  return {
    queryKey: getActionStopDBInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StopDBInstance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStopDBInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStopDBInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StopDBInstance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStopDBInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=StopDBInstance'].get({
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

export function getPostActionStopDBInstanceMutationKey() {
  return ['#Action=StopDBInstance', '/#Action=StopDBInstance', 'POST'] as const
}

export function getPostActionStopDBInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StopDBInstance']['post']>[0]
      options: Parameters<(typeof client)['#Action=StopDBInstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopDBInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StopDBInstance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStopDBInstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StopDBInstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StopDBInstance']['post']>[0]
            options: Parameters<(typeof client)['#Action=StopDBInstance']['post']>[1]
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
  const mutationDefaults = getPostActionStopDBInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionStopDBInstanceAutomatedBackupsReplicationQueryKey(
  options: Parameters<
    (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=StopDBInstanceAutomatedBackupsReplication',
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    keyArgs,
  ] as const
}

export function getActionStopDBInstanceAutomatedBackupsReplicationQueryOptions(
  options: Parameters<
    (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']
  >[0],
) {
  return {
    queryKey: getActionStopDBInstanceAutomatedBackupsReplicationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=StopDBInstanceAutomatedBackupsReplication'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useActionStopDBInstanceAutomatedBackupsReplication<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']>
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
              ReturnType<
                (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStopDBInstanceAutomatedBackupsReplicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStopDBInstanceAutomatedBackupsReplicationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          '#Action=StopDBInstanceAutomatedBackupsReplication'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionStopDBInstanceAutomatedBackupsReplicationMutationKey() {
  return [
    '#Action=StopDBInstanceAutomatedBackupsReplication',
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    'POST',
  ] as const
}

export function getPostActionStopDBInstanceAutomatedBackupsReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStopDBInstanceAutomatedBackupsReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=StopDBInstanceAutomatedBackupsReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionStopDBInstanceAutomatedBackupsReplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']>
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
              ReturnType<
                (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=StopDBInstanceAutomatedBackupsReplication']['post']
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
  const mutationDefaults = getPostActionStopDBInstanceAutomatedBackupsReplicationMutationOptions<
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

export function getActionSwitchoverBlueGreenDeploymentQueryKey(
  options: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SwitchoverBlueGreenDeployment',
    '/#Action=SwitchoverBlueGreenDeployment',
    keyArgs,
  ] as const
}

export function getActionSwitchoverBlueGreenDeploymentQueryOptions(
  options: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>[0],
) {
  return {
    queryKey: getActionSwitchoverBlueGreenDeploymentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SwitchoverBlueGreenDeployment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionSwitchoverBlueGreenDeployment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSwitchoverBlueGreenDeploymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionSwitchoverBlueGreenDeploymentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SwitchoverBlueGreenDeployment'].get({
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

export function getPostActionSwitchoverBlueGreenDeploymentMutationKey() {
  return [
    '#Action=SwitchoverBlueGreenDeployment',
    '/#Action=SwitchoverBlueGreenDeployment',
    'POST',
  ] as const
}

export function getPostActionSwitchoverBlueGreenDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>[0]
      options: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSwitchoverBlueGreenDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SwitchoverBlueGreenDeployment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSwitchoverBlueGreenDeployment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>[0]
            options: Parameters<(typeof client)['#Action=SwitchoverBlueGreenDeployment']['post']>[1]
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
  const mutationDefaults = getPostActionSwitchoverBlueGreenDeploymentMutationOptions<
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

export function getActionSwitchoverReadReplicaQueryKey(
  options: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SwitchoverReadReplica', '/#Action=SwitchoverReadReplica', keyArgs] as const
}

export function getActionSwitchoverReadReplicaQueryOptions(
  options: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['get']>[0],
) {
  return {
    queryKey: getActionSwitchoverReadReplicaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=SwitchoverReadReplica'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionSwitchoverReadReplica<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSwitchoverReadReplicaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionSwitchoverReadReplicaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=SwitchoverReadReplica'].get({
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

export function getPostActionSwitchoverReadReplicaMutationKey() {
  return ['#Action=SwitchoverReadReplica', '/#Action=SwitchoverReadReplica', 'POST'] as const
}

export function getPostActionSwitchoverReadReplicaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['post']>[0]
      options: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSwitchoverReadReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SwitchoverReadReplica'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSwitchoverReadReplica<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SwitchoverReadReplica']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['post']>[0]
            options: Parameters<(typeof client)['#Action=SwitchoverReadReplica']['post']>[1]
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
  const mutationDefaults = getPostActionSwitchoverReadReplicaMutationOptions<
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
