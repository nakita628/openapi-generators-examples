import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionAddTagsToResourceKey() {
  return ['#Action=AddTagsToResource'] as const
}

export function getActionAuthorizeCacheSecurityGroupIngressKey() {
  return ['#Action=AuthorizeCacheSecurityGroupIngress'] as const
}

export function getActionBatchApplyUpdateActionKey() {
  return ['#Action=BatchApplyUpdateAction'] as const
}

export function getActionBatchStopUpdateActionKey() {
  return ['#Action=BatchStopUpdateAction'] as const
}

export function getActionCompleteMigrationKey() {
  return ['#Action=CompleteMigration'] as const
}

export function getActionCopySnapshotKey() {
  return ['#Action=CopySnapshot'] as const
}

export function getActionCreateCacheClusterKey() {
  return ['#Action=CreateCacheCluster'] as const
}

export function getActionCreateCacheParameterGroupKey() {
  return ['#Action=CreateCacheParameterGroup'] as const
}

export function getActionCreateCacheSecurityGroupKey() {
  return ['#Action=CreateCacheSecurityGroup'] as const
}

export function getActionCreateCacheSubnetGroupKey() {
  return ['#Action=CreateCacheSubnetGroup'] as const
}

export function getActionCreateGlobalReplicationGroupKey() {
  return ['#Action=CreateGlobalReplicationGroup'] as const
}

export function getActionCreateReplicationGroupKey() {
  return ['#Action=CreateReplicationGroup'] as const
}

export function getActionCreateSnapshotKey() {
  return ['#Action=CreateSnapshot'] as const
}

export function getActionCreateUserKey() {
  return ['#Action=CreateUser'] as const
}

export function getActionCreateUserGroupKey() {
  return ['#Action=CreateUserGroup'] as const
}

export function getActionDecreaseNodeGroupsInGlobalReplicationGroupKey() {
  return ['#Action=DecreaseNodeGroupsInGlobalReplicationGroup'] as const
}

export function getActionDecreaseReplicaCountKey() {
  return ['#Action=DecreaseReplicaCount'] as const
}

export function getActionDeleteCacheClusterKey() {
  return ['#Action=DeleteCacheCluster'] as const
}

export function getActionDeleteCacheParameterGroupKey() {
  return ['#Action=DeleteCacheParameterGroup'] as const
}

export function getActionDeleteCacheSecurityGroupKey() {
  return ['#Action=DeleteCacheSecurityGroup'] as const
}

export function getActionDeleteCacheSubnetGroupKey() {
  return ['#Action=DeleteCacheSubnetGroup'] as const
}

export function getActionDeleteGlobalReplicationGroupKey() {
  return ['#Action=DeleteGlobalReplicationGroup'] as const
}

export function getActionDeleteReplicationGroupKey() {
  return ['#Action=DeleteReplicationGroup'] as const
}

export function getActionDeleteSnapshotKey() {
  return ['#Action=DeleteSnapshot'] as const
}

export function getActionDeleteUserKey() {
  return ['#Action=DeleteUser'] as const
}

export function getActionDeleteUserGroupKey() {
  return ['#Action=DeleteUserGroup'] as const
}

export function getActionDescribeCacheClustersKey() {
  return ['#Action=DescribeCacheClusters'] as const
}

export function getActionDescribeCacheEngineVersionsKey() {
  return ['#Action=DescribeCacheEngineVersions'] as const
}

export function getActionDescribeCacheParameterGroupsKey() {
  return ['#Action=DescribeCacheParameterGroups'] as const
}

export function getActionDescribeCacheParametersKey() {
  return ['#Action=DescribeCacheParameters'] as const
}

export function getActionDescribeCacheSecurityGroupsKey() {
  return ['#Action=DescribeCacheSecurityGroups'] as const
}

export function getActionDescribeCacheSubnetGroupsKey() {
  return ['#Action=DescribeCacheSubnetGroups'] as const
}

export function getActionDescribeEngineDefaultParametersKey() {
  return ['#Action=DescribeEngineDefaultParameters'] as const
}

export function getActionDescribeEventsKey() {
  return ['#Action=DescribeEvents'] as const
}

export function getActionDescribeGlobalReplicationGroupsKey() {
  return ['#Action=DescribeGlobalReplicationGroups'] as const
}

export function getActionDescribeReplicationGroupsKey() {
  return ['#Action=DescribeReplicationGroups'] as const
}

export function getActionDescribeReservedCacheNodesKey() {
  return ['#Action=DescribeReservedCacheNodes'] as const
}

export function getActionDescribeReservedCacheNodesOfferingsKey() {
  return ['#Action=DescribeReservedCacheNodesOfferings'] as const
}

export function getActionDescribeServiceUpdatesKey() {
  return ['#Action=DescribeServiceUpdates'] as const
}

export function getActionDescribeSnapshotsKey() {
  return ['#Action=DescribeSnapshots'] as const
}

export function getActionDescribeUpdateActionsKey() {
  return ['#Action=DescribeUpdateActions'] as const
}

export function getActionDescribeUserGroupsKey() {
  return ['#Action=DescribeUserGroups'] as const
}

export function getActionDescribeUsersKey() {
  return ['#Action=DescribeUsers'] as const
}

export function getActionDisassociateGlobalReplicationGroupKey() {
  return ['#Action=DisassociateGlobalReplicationGroup'] as const
}

export function getActionFailoverGlobalReplicationGroupKey() {
  return ['#Action=FailoverGlobalReplicationGroup'] as const
}

export function getActionIncreaseNodeGroupsInGlobalReplicationGroupKey() {
  return ['#Action=IncreaseNodeGroupsInGlobalReplicationGroup'] as const
}

export function getActionIncreaseReplicaCountKey() {
  return ['#Action=IncreaseReplicaCount'] as const
}

export function getActionListAllowedNodeTypeModificationsKey() {
  return ['#Action=ListAllowedNodeTypeModifications'] as const
}

export function getActionListTagsForResourceKey() {
  return ['#Action=ListTagsForResource'] as const
}

export function getActionModifyCacheClusterKey() {
  return ['#Action=ModifyCacheCluster'] as const
}

export function getActionModifyCacheParameterGroupKey() {
  return ['#Action=ModifyCacheParameterGroup'] as const
}

export function getActionModifyCacheSubnetGroupKey() {
  return ['#Action=ModifyCacheSubnetGroup'] as const
}

export function getActionModifyGlobalReplicationGroupKey() {
  return ['#Action=ModifyGlobalReplicationGroup'] as const
}

export function getActionModifyReplicationGroupKey() {
  return ['#Action=ModifyReplicationGroup'] as const
}

export function getActionModifyReplicationGroupShardConfigurationKey() {
  return ['#Action=ModifyReplicationGroupShardConfiguration'] as const
}

export function getActionModifyUserKey() {
  return ['#Action=ModifyUser'] as const
}

export function getActionModifyUserGroupKey() {
  return ['#Action=ModifyUserGroup'] as const
}

export function getActionPurchaseReservedCacheNodesOfferingKey() {
  return ['#Action=PurchaseReservedCacheNodesOffering'] as const
}

export function getActionRebalanceSlotsInGlobalReplicationGroupKey() {
  return ['#Action=RebalanceSlotsInGlobalReplicationGroup'] as const
}

export function getActionRebootCacheClusterKey() {
  return ['#Action=RebootCacheCluster'] as const
}

export function getActionRemoveTagsFromResourceKey() {
  return ['#Action=RemoveTagsFromResource'] as const
}

export function getActionResetCacheParameterGroupKey() {
  return ['#Action=ResetCacheParameterGroup'] as const
}

export function getActionRevokeCacheSecurityGroupIngressKey() {
  return ['#Action=RevokeCacheSecurityGroupIngress'] as const
}

export function getActionStartMigrationKey() {
  return ['#Action=StartMigration'] as const
}

export function getActionTestFailoverKey() {
  return ['#Action=TestFailover'] as const
}

export function getActionAddTagsToResourceQueryKey(
  options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddTagsToResource', '/#Action=AddTagsToResource', keyArgs] as const
}

export function getActionAddTagsToResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddTagsToResourceQueryKey>
  >({
    queryKey: getActionAddTagsToResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddTagsToResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAddTagsToResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAddTagsToResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddTagsToResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAddTagsToResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionAddTagsToResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddTagsToResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAddTagsToResourceMutationOptions<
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

export function getActionAuthorizeCacheSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AuthorizeCacheSecurityGroupIngress',
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionAuthorizeCacheSecurityGroupIngressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAuthorizeCacheSecurityGroupIngressQueryKey>
  >({
    queryKey: getActionAuthorizeCacheSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AuthorizeCacheSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionAuthorizeCacheSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>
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
              ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAuthorizeCacheSecurityGroupIngressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionAuthorizeCacheSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionAuthorizeCacheSecurityGroupIngressMutationKey() {
  return [
    '#Action=AuthorizeCacheSecurityGroupIngress',
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionAuthorizeCacheSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeCacheSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeCacheSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionAuthorizeCacheSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>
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
              ReturnType<(typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=AuthorizeCacheSecurityGroupIngress']['post']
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
    const mutationDefaults = getPostActionAuthorizeCacheSecurityGroupIngressMutationOptions<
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

export function getActionBatchApplyUpdateActionQueryKey(
  options: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BatchApplyUpdateAction', '/#Action=BatchApplyUpdateAction', keyArgs] as const
}

export function getActionBatchApplyUpdateActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchApplyUpdateActionQueryKey>
  >({
    queryKey: getActionBatchApplyUpdateActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchApplyUpdateAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionBatchApplyUpdateAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionBatchApplyUpdateActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionBatchApplyUpdateActionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionBatchApplyUpdateActionMutationKey() {
  return ['#Action=BatchApplyUpdateAction', '/#Action=BatchApplyUpdateAction', 'POST'] as const
}

export function getPostActionBatchApplyUpdateActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchApplyUpdateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchApplyUpdateAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionBatchApplyUpdateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchApplyUpdateAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchApplyUpdateAction']['post']>[1]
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
    const mutationDefaults = getPostActionBatchApplyUpdateActionMutationOptions<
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

export function getActionBatchStopUpdateActionQueryKey(
  options: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BatchStopUpdateAction', '/#Action=BatchStopUpdateAction', keyArgs] as const
}

export function getActionBatchStopUpdateActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchStopUpdateActionQueryKey>
  >({
    queryKey: getActionBatchStopUpdateActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchStopUpdateAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionBatchStopUpdateAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionBatchStopUpdateActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionBatchStopUpdateActionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionBatchStopUpdateActionMutationKey() {
  return ['#Action=BatchStopUpdateAction', '/#Action=BatchStopUpdateAction', 'POST'] as const
}

export function getPostActionBatchStopUpdateActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchStopUpdateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchStopUpdateAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionBatchStopUpdateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchStopUpdateAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchStopUpdateAction']['post']>[1]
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
    const mutationDefaults = getPostActionBatchStopUpdateActionMutationOptions<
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

export function getActionCompleteMigrationQueryKey(
  options: Parameters<(typeof client)['#Action=CompleteMigration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CompleteMigration', '/#Action=CompleteMigration', keyArgs] as const
}

export function getActionCompleteMigrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CompleteMigration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCompleteMigrationQueryKey>
  >({
    queryKey: getActionCompleteMigrationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CompleteMigration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCompleteMigration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCompleteMigrationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CompleteMigration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCompleteMigrationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCompleteMigrationMutationKey() {
  return ['#Action=CompleteMigration', '/#Action=CompleteMigration', 'POST'] as const
}

export function getPostActionCompleteMigrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CompleteMigration']['post']>[0]
      options: Parameters<(typeof client)['#Action=CompleteMigration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCompleteMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CompleteMigration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCompleteMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CompleteMigration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CompleteMigration']['post']>[0]
            options: Parameters<(typeof client)['#Action=CompleteMigration']['post']>[1]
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
    const mutationDefaults = getPostActionCompleteMigrationMutationOptions<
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

export function getActionCopySnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CopySnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopySnapshot', '/#Action=CopySnapshot', keyArgs] as const
}

export function getActionCopySnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CopySnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCopySnapshotQueryKey>
  >({
    queryKey: getActionCopySnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CopySnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCopySnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCopySnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopySnapshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCopySnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCopySnapshotMutationKey() {
  return ['#Action=CopySnapshot', '/#Action=CopySnapshot', 'POST'] as const
}

export function getPostActionCopySnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopySnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopySnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopySnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopySnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCopySnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CopySnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CopySnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopySnapshot']['post']>[1]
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
    const mutationDefaults = getPostActionCopySnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCreateCacheClusterQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCacheCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateCacheCluster', '/#Action=CreateCacheCluster', keyArgs] as const
}

export function getActionCreateCacheClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCacheCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateCacheClusterQueryKey>
  >({
    queryKey: getActionCreateCacheClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCacheCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateCacheCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateCacheClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCacheCluster']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateCacheClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateCacheClusterMutationKey() {
  return ['#Action=CreateCacheCluster', '/#Action=CreateCacheCluster', 'POST'] as const
}

export function getPostActionCreateCacheClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCacheCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCacheCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCacheClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCacheCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateCacheCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateCacheCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCacheCluster']['post']>[1]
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
    const mutationDefaults = getPostActionCreateCacheClusterMutationOptions<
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

export function getActionCreateCacheParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateCacheParameterGroup',
    '/#Action=CreateCacheParameterGroup',
    keyArgs,
  ] as const
}

export function getActionCreateCacheParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateCacheParameterGroupQueryKey>
  >({
    queryKey: getActionCreateCacheParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCacheParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateCacheParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateCacheParameterGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateCacheParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateCacheParameterGroupMutationKey() {
  return [
    '#Action=CreateCacheParameterGroup',
    '/#Action=CreateCacheParameterGroup',
    'POST',
  ] as const
}

export function getPostActionCreateCacheParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCacheParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCacheParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateCacheParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCacheParameterGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateCacheParameterGroupMutationOptions<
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

export function getActionCreateCacheSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateCacheSecurityGroup', '/#Action=CreateCacheSecurityGroup', keyArgs] as const
}

export function getActionCreateCacheSecurityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateCacheSecurityGroupQueryKey>
  >({
    queryKey: getActionCreateCacheSecurityGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCacheSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateCacheSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateCacheSecurityGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateCacheSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateCacheSecurityGroupMutationKey() {
  return ['#Action=CreateCacheSecurityGroup', '/#Action=CreateCacheSecurityGroup', 'POST'] as const
}

export function getPostActionCreateCacheSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCacheSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCacheSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateCacheSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCacheSecurityGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateCacheSecurityGroupMutationOptions<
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

export function getActionCreateCacheSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateCacheSubnetGroup', '/#Action=CreateCacheSubnetGroup', keyArgs] as const
}

export function getActionCreateCacheSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateCacheSubnetGroupQueryKey>
  >({
    queryKey: getActionCreateCacheSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCacheSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateCacheSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateCacheSubnetGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateCacheSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateCacheSubnetGroupMutationKey() {
  return ['#Action=CreateCacheSubnetGroup', '/#Action=CreateCacheSubnetGroup', 'POST'] as const
}

export function getPostActionCreateCacheSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCacheSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCacheSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateCacheSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCacheSubnetGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateCacheSubnetGroupMutationOptions<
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

export function getActionCreateGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateGlobalReplicationGroup',
    '/#Action=CreateGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionCreateGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionCreateGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateGlobalReplicationGroupMutationKey() {
  return [
    '#Action=CreateGlobalReplicationGroup',
    '/#Action=CreateGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionCreateGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateGlobalReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateGlobalReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateGlobalReplicationGroupMutationOptions<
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

export function getActionCreateReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReplicationGroup', '/#Action=CreateReplicationGroup', keyArgs] as const
}

export function getActionCreateReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateReplicationGroupQueryKey>
  >({
    queryKey: getActionCreateReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionCreateReplicationGroupMutationKey() {
  return ['#Action=CreateReplicationGroup', '/#Action=CreateReplicationGroup', 'POST'] as const
}

export function getPostActionCreateReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateReplicationGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateReplicationGroupMutationOptions<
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

export function getActionCreateSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CreateSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSnapshot', '/#Action=CreateSnapshot', keyArgs] as const
}

export function getActionCreateSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateSnapshotQueryKey>
  >({
    queryKey: getActionCreateSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSnapshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateSnapshotMutationKey() {
  return ['#Action=CreateSnapshot', '/#Action=CreateSnapshot', 'POST'] as const
}

export function getPostActionCreateSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateSnapshot']['post']>[1]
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
    const mutationDefaults = getPostActionCreateSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCreateUserQueryKey(
  options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateUser', '/#Action=CreateUser', keyArgs] as const
}

export function getActionCreateUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateUserQueryKey>
  >({
    queryKey: getActionCreateUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateUserMutationKey() {
  return ['#Action=CreateUser', '/#Action=CreateUser', 'POST'] as const
}

export function getPostActionCreateUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateUser']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateUser']['post']>[1]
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
    const mutationDefaults = getPostActionCreateUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionCreateUserGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateUserGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateUserGroup', '/#Action=CreateUserGroup', keyArgs] as const
}

export function getActionCreateUserGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateUserGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateUserGroupQueryKey>
  >({
    queryKey: getActionCreateUserGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateUserGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionCreateUserGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateUserGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUserGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateUserGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionCreateUserGroupMutationKey() {
  return ['#Action=CreateUserGroup', '/#Action=CreateUserGroup', 'POST'] as const
}

export function getPostActionCreateUserGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateUserGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateUserGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateUserGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateUserGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionCreateUserGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateUserGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateUserGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateUserGroup']['post']>[1]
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
    const mutationDefaults = getPostActionCreateUserGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryKey(
  options: Parameters<
    (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        '#Action=DecreaseNodeGroupsInGlobalReplicationGroup'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActionDecreaseNodeGroupsInGlobalReplicationGroup<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']>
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
              ReturnType<
                (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDecreaseNodeGroupsInGlobalReplicationGroupQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDecreaseNodeGroupsInGlobalReplicationGroupMutationKey() {
  return [
    '#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionDecreaseNodeGroupsInGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDecreaseNodeGroupsInGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=DecreaseNodeGroupsInGlobalReplicationGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDecreaseNodeGroupsInGlobalReplicationGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']>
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
              ReturnType<
                (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DecreaseNodeGroupsInGlobalReplicationGroup']['post']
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
    const mutationDefaults = getPostActionDecreaseNodeGroupsInGlobalReplicationGroupMutationOptions<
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

export function getActionDecreaseReplicaCountQueryKey(
  options: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DecreaseReplicaCount', '/#Action=DecreaseReplicaCount', keyArgs] as const
}

export function getActionDecreaseReplicaCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDecreaseReplicaCountQueryKey>
  >({
    queryKey: getActionDecreaseReplicaCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DecreaseReplicaCount'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDecreaseReplicaCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDecreaseReplicaCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDecreaseReplicaCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDecreaseReplicaCountMutationKey() {
  return ['#Action=DecreaseReplicaCount', '/#Action=DecreaseReplicaCount', 'POST'] as const
}

export function getPostActionDecreaseReplicaCountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['post']>[0]
      options: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDecreaseReplicaCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DecreaseReplicaCount'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDecreaseReplicaCount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DecreaseReplicaCount']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['post']>[0]
            options: Parameters<(typeof client)['#Action=DecreaseReplicaCount']['post']>[1]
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
    const mutationDefaults = getPostActionDecreaseReplicaCountMutationOptions<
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

export function getActionDeleteCacheClusterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCacheCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteCacheCluster', '/#Action=DeleteCacheCluster', keyArgs] as const
}

export function getActionDeleteCacheClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCacheCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteCacheClusterQueryKey>
  >({
    queryKey: getActionDeleteCacheClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCacheCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteCacheCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteCacheClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCacheCluster']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteCacheClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteCacheClusterMutationKey() {
  return ['#Action=DeleteCacheCluster', '/#Action=DeleteCacheCluster', 'POST'] as const
}

export function getPostActionDeleteCacheClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCacheCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCacheCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCacheClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCacheCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteCacheCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteCacheCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCacheCluster']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteCacheClusterMutationOptions<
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

export function getActionDeleteCacheParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteCacheParameterGroup',
    '/#Action=DeleteCacheParameterGroup',
    keyArgs,
  ] as const
}

export function getActionDeleteCacheParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteCacheParameterGroupQueryKey>
  >({
    queryKey: getActionDeleteCacheParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCacheParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteCacheParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteCacheParameterGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteCacheParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteCacheParameterGroupMutationKey() {
  return [
    '#Action=DeleteCacheParameterGroup',
    '/#Action=DeleteCacheParameterGroup',
    'POST',
  ] as const
}

export function getPostActionDeleteCacheParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCacheParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCacheParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteCacheParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCacheParameterGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteCacheParameterGroupMutationOptions<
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

export function getActionDeleteCacheSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteCacheSecurityGroup', '/#Action=DeleteCacheSecurityGroup', keyArgs] as const
}

export function getActionDeleteCacheSecurityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteCacheSecurityGroupQueryKey>
  >({
    queryKey: getActionDeleteCacheSecurityGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCacheSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteCacheSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteCacheSecurityGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteCacheSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteCacheSecurityGroupMutationKey() {
  return ['#Action=DeleteCacheSecurityGroup', '/#Action=DeleteCacheSecurityGroup', 'POST'] as const
}

export function getPostActionDeleteCacheSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCacheSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCacheSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteCacheSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCacheSecurityGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteCacheSecurityGroupMutationOptions<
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

export function getActionDeleteCacheSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteCacheSubnetGroup', '/#Action=DeleteCacheSubnetGroup', keyArgs] as const
}

export function getActionDeleteCacheSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteCacheSubnetGroupQueryKey>
  >({
    queryKey: getActionDeleteCacheSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCacheSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteCacheSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteCacheSubnetGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteCacheSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteCacheSubnetGroupMutationKey() {
  return ['#Action=DeleteCacheSubnetGroup', '/#Action=DeleteCacheSubnetGroup', 'POST'] as const
}

export function getPostActionDeleteCacheSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCacheSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCacheSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteCacheSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCacheSubnetGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteCacheSubnetGroupMutationOptions<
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

export function getActionDeleteGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteGlobalReplicationGroup',
    '/#Action=DeleteGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionDeleteGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionDeleteGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteGlobalReplicationGroupMutationKey() {
  return [
    '#Action=DeleteGlobalReplicationGroup',
    '/#Action=DeleteGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionDeleteGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteGlobalReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteGlobalReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteGlobalReplicationGroupMutationOptions<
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

export function getActionDeleteReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReplicationGroup', '/#Action=DeleteReplicationGroup', keyArgs] as const
}

export function getActionDeleteReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteReplicationGroupQueryKey>
  >({
    queryKey: getActionDeleteReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDeleteReplicationGroupMutationKey() {
  return ['#Action=DeleteReplicationGroup', '/#Action=DeleteReplicationGroup', 'POST'] as const
}

export function getPostActionDeleteReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteReplicationGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteReplicationGroupMutationOptions<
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

export function getActionDeleteSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSnapshot', '/#Action=DeleteSnapshot', keyArgs] as const
}

export function getActionDeleteSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSnapshotQueryKey>
  >({
    queryKey: getActionDeleteSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSnapshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteSnapshotMutationKey() {
  return ['#Action=DeleteSnapshot', '/#Action=DeleteSnapshot', 'POST'] as const
}

export function getPostActionDeleteSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteSnapshot']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteUserQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUser', '/#Action=DeleteUser', keyArgs] as const
}

export function getActionDeleteUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUserQueryKey>
  >({
    queryKey: getActionDeleteUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteUserMutationKey() {
  return ['#Action=DeleteUser', '/#Action=DeleteUser', 'POST'] as const
}

export function getPostActionDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteUser']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteUser']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDeleteUserGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUserGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUserGroup', '/#Action=DeleteUserGroup', keyArgs] as const
}

export function getActionDeleteUserGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUserGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUserGroupQueryKey>
  >({
    queryKey: getActionDeleteUserGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUserGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDeleteUserGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteUserGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUserGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteUserGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDeleteUserGroupMutationKey() {
  return ['#Action=DeleteUserGroup', '/#Action=DeleteUserGroup', 'POST'] as const
}

export function getPostActionDeleteUserGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUserGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUserGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUserGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUserGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDeleteUserGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteUserGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteUserGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteUserGroup']['post']>[1]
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
    const mutationDefaults = getPostActionDeleteUserGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeCacheClustersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeCacheClusters', '/#Action=DescribeCacheClusters', keyArgs] as const
}

export function getActionDescribeCacheClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheClusters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheClustersQueryKey>
  >({
    queryKey: getActionDescribeCacheClustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheClusters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheClusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheClustersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheClusters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeCacheClustersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeCacheClustersMutationKey() {
  return ['#Action=DescribeCacheClusters', '/#Action=DescribeCacheClusters', 'POST'] as const
}

export function getPostActionDescribeCacheClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheClusters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheClusters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheClusters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheClusters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheClusters']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheClustersMutationOptions<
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

export function getActionDescribeCacheEngineVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeCacheEngineVersions',
    '/#Action=DescribeCacheEngineVersions',
    keyArgs,
  ] as const
}

export function getActionDescribeCacheEngineVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheEngineVersionsQueryKey>
  >({
    queryKey: getActionDescribeCacheEngineVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheEngineVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheEngineVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheEngineVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeCacheEngineVersionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeCacheEngineVersionsMutationKey() {
  return [
    '#Action=DescribeCacheEngineVersions',
    '/#Action=DescribeCacheEngineVersions',
    'POST',
  ] as const
}

export function getPostActionDescribeCacheEngineVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheEngineVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheEngineVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheEngineVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheEngineVersions']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheEngineVersionsMutationOptions<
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

export function getActionDescribeCacheParameterGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeCacheParameterGroups',
    '/#Action=DescribeCacheParameterGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeCacheParameterGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheParameterGroupsQueryKey>
  >({
    queryKey: getActionDescribeCacheParameterGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheParameterGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheParameterGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheParameterGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeCacheParameterGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeCacheParameterGroupsMutationKey() {
  return [
    '#Action=DescribeCacheParameterGroups',
    '/#Action=DescribeCacheParameterGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeCacheParameterGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheParameterGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheParameterGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheParameterGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheParameterGroupsMutationOptions<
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

export function getActionDescribeCacheParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeCacheParameters', '/#Action=DescribeCacheParameters', keyArgs] as const
}

export function getActionDescribeCacheParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheParametersQueryKey>
  >({
    queryKey: getActionDescribeCacheParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheParameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeCacheParametersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeCacheParametersMutationKey() {
  return ['#Action=DescribeCacheParameters', '/#Action=DescribeCacheParameters', 'POST'] as const
}

export function getPostActionDescribeCacheParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheParameters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheParameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheParameters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheParameters']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheParametersMutationOptions<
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

export function getActionDescribeCacheSecurityGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeCacheSecurityGroups',
    '/#Action=DescribeCacheSecurityGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeCacheSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheSecurityGroupsQueryKey>
  >({
    queryKey: getActionDescribeCacheSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheSecurityGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheSecurityGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeCacheSecurityGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeCacheSecurityGroupsMutationKey() {
  return [
    '#Action=DescribeCacheSecurityGroups',
    '/#Action=DescribeCacheSecurityGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeCacheSecurityGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheSecurityGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheSecurityGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheSecurityGroupsMutationOptions<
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

export function getActionDescribeCacheSubnetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeCacheSubnetGroups',
    '/#Action=DescribeCacheSubnetGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeCacheSubnetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeCacheSubnetGroupsQueryKey>
  >({
    queryKey: getActionDescribeCacheSubnetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeCacheSubnetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeCacheSubnetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeCacheSubnetGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeCacheSubnetGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeCacheSubnetGroupsMutationKey() {
  return [
    '#Action=DescribeCacheSubnetGroups',
    '/#Action=DescribeCacheSubnetGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeCacheSubnetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeCacheSubnetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeCacheSubnetGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeCacheSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeCacheSubnetGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeCacheSubnetGroupsMutationOptions<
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

export function getActionDescribeEngineDefaultParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEngineDefaultParametersQueryKey>
  >({
    queryKey: getActionDescribeEngineDefaultParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEngineDefaultParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeEngineDefaultParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeEngineDefaultParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEngineDefaultParameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeEngineDefaultParametersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDescribeEngineDefaultParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEngineDefaultParameters']['post']>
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeEngineDefaultParametersMutationOptions<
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

export function getActionDescribeEventsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', keyArgs] as const
}

export function getActionDescribeEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEventsQueryKey>
  >({
    queryKey: getActionDescribeEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEvents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDescribeGlobalReplicationGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeGlobalReplicationGroups',
    '/#Action=DescribeGlobalReplicationGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeGlobalReplicationGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeGlobalReplicationGroupsQueryKey>
  >({
    queryKey: getActionDescribeGlobalReplicationGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeGlobalReplicationGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeGlobalReplicationGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeGlobalReplicationGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeGlobalReplicationGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeGlobalReplicationGroupsMutationKey() {
  return [
    '#Action=DescribeGlobalReplicationGroups',
    '/#Action=DescribeGlobalReplicationGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeGlobalReplicationGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeGlobalReplicationGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeGlobalReplicationGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeGlobalReplicationGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeGlobalReplicationGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeGlobalReplicationGroups']['post']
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
    const mutationDefaults = getPostActionDescribeGlobalReplicationGroupsMutationOptions<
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

export function getActionDescribeReplicationGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReplicationGroups',
    '/#Action=DescribeReplicationGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeReplicationGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReplicationGroupsQueryKey>
  >({
    queryKey: getActionDescribeReplicationGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReplicationGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeReplicationGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeReplicationGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeReplicationGroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeReplicationGroupsMutationKey() {
  return [
    '#Action=DescribeReplicationGroups',
    '/#Action=DescribeReplicationGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeReplicationGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReplicationGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReplicationGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeReplicationGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReplicationGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReplicationGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeReplicationGroupsMutationOptions<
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

export function getActionDescribeReservedCacheNodesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedCacheNodes',
    '/#Action=DescribeReservedCacheNodes',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedCacheNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReservedCacheNodesQueryKey>
  >({
    queryKey: getActionDescribeReservedCacheNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReservedCacheNodes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeReservedCacheNodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeReservedCacheNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeReservedCacheNodesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeReservedCacheNodesMutationKey() {
  return [
    '#Action=DescribeReservedCacheNodes',
    '/#Action=DescribeReservedCacheNodes',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedCacheNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedCacheNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedCacheNodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeReservedCacheNodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodes']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeReservedCacheNodesMutationOptions<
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

export function getActionDescribeReservedCacheNodesOfferingsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedCacheNodesOfferings',
    '/#Action=DescribeReservedCacheNodesOfferings',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedCacheNodesOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReservedCacheNodesOfferingsQueryKey>
  >({
    queryKey: getActionDescribeReservedCacheNodesOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReservedCacheNodesOfferings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeReservedCacheNodesOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>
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
              ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeReservedCacheNodesOfferingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeReservedCacheNodesOfferingsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeReservedCacheNodesOfferingsMutationKey() {
  return [
    '#Action=DescribeReservedCacheNodesOfferings',
    '/#Action=DescribeReservedCacheNodesOfferings',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedCacheNodesOfferingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedCacheNodesOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedCacheNodesOfferings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeReservedCacheNodesOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>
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
              ReturnType<(typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeReservedCacheNodesOfferings']['post']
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
    const mutationDefaults = getPostActionDescribeReservedCacheNodesOfferingsMutationOptions<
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

export function getActionDescribeServiceUpdatesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeServiceUpdates', '/#Action=DescribeServiceUpdates', keyArgs] as const
}

export function getActionDescribeServiceUpdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeServiceUpdatesQueryKey>
  >({
    queryKey: getActionDescribeServiceUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeServiceUpdates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeServiceUpdates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeServiceUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeServiceUpdatesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDescribeServiceUpdatesMutationKey() {
  return ['#Action=DescribeServiceUpdates', '/#Action=DescribeServiceUpdates', 'POST'] as const
}

export function getPostActionDescribeServiceUpdatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeServiceUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeServiceUpdates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeServiceUpdates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeServiceUpdates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeServiceUpdates']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeServiceUpdatesMutationOptions<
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

export function getActionDescribeSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeSnapshots', '/#Action=DescribeSnapshots', keyArgs] as const
}

export function getActionDescribeSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeSnapshots']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeSnapshotsQueryKey>
  >({
    queryKey: getActionDescribeSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSnapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeSnapshotsMutationKey() {
  return ['#Action=DescribeSnapshots', '/#Action=DescribeSnapshots', 'POST'] as const
}

export function getPostActionDescribeSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSnapshots'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshots']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeSnapshots']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeSnapshotsMutationOptions<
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

export function getActionDescribeUpdateActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeUpdateActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeUpdateActions', '/#Action=DescribeUpdateActions', keyArgs] as const
}

export function getActionDescribeUpdateActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeUpdateActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeUpdateActionsQueryKey>
  >({
    queryKey: getActionDescribeUpdateActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeUpdateActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeUpdateActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeUpdateActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeUpdateActions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeUpdateActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeUpdateActionsMutationKey() {
  return ['#Action=DescribeUpdateActions', '/#Action=DescribeUpdateActions', 'POST'] as const
}

export function getPostActionDescribeUpdateActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeUpdateActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeUpdateActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeUpdateActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeUpdateActions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeUpdateActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUpdateActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeUpdateActions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeUpdateActions']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeUpdateActionsMutationOptions<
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

export function getActionDescribeUserGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeUserGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeUserGroups', '/#Action=DescribeUserGroups', keyArgs] as const
}

export function getActionDescribeUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeUserGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeUserGroupsQueryKey>
  >({
    queryKey: getActionDescribeUserGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeUserGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeUserGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeUserGroups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeUserGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeUserGroupsMutationKey() {
  return ['#Action=DescribeUserGroups', '/#Action=DescribeUserGroups', 'POST'] as const
}

export function getPostActionDescribeUserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeUserGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeUserGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeUserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeUserGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUserGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeUserGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeUserGroups']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeUserGroupsMutationOptions<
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

export function getActionDescribeUsersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeUsers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeUsers', '/#Action=DescribeUsers', keyArgs] as const
}

export function getActionDescribeUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeUsers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeUsersQueryKey>
  >({
    queryKey: getActionDescribeUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeUsers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDescribeUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeUsers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionDescribeUsersMutationKey() {
  return ['#Action=DescribeUsers', '/#Action=DescribeUsers', 'POST'] as const
}

export function getPostActionDescribeUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeUsers']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeUsers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDescribeUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeUsers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DescribeUsers']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeUsers']['post']>[1]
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
    const mutationDefaults = getPostActionDescribeUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionDisassociateGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisassociateGlobalReplicationGroup',
    '/#Action=DisassociateGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionDisassociateGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisassociateGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionDisassociateGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisassociateGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionDisassociateGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>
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
              ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDisassociateGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDisassociateGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionDisassociateGlobalReplicationGroupMutationKey() {
  return [
    '#Action=DisassociateGlobalReplicationGroup',
    '/#Action=DisassociateGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionDisassociateGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisassociateGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisassociateGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionDisassociateGlobalReplicationGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>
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
              ReturnType<(typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DisassociateGlobalReplicationGroup']['post']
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
    const mutationDefaults = getPostActionDisassociateGlobalReplicationGroupMutationOptions<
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

export function getActionFailoverGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=FailoverGlobalReplicationGroup',
    '/#Action=FailoverGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionFailoverGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionFailoverGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionFailoverGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=FailoverGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionFailoverGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionFailoverGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionFailoverGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionFailoverGlobalReplicationGroupMutationKey() {
  return [
    '#Action=FailoverGlobalReplicationGroup',
    '/#Action=FailoverGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionFailoverGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFailoverGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=FailoverGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionFailoverGlobalReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=FailoverGlobalReplicationGroup']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=FailoverGlobalReplicationGroup']['post']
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
    const mutationDefaults = getPostActionFailoverGlobalReplicationGroupMutationOptions<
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

export function getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryKey(
  options: Parameters<
    (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        '#Action=IncreaseNodeGroupsInGlobalReplicationGroup'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActionIncreaseNodeGroupsInGlobalReplicationGroup<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']>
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
              ReturnType<
                (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionIncreaseNodeGroupsInGlobalReplicationGroupQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostActionIncreaseNodeGroupsInGlobalReplicationGroupMutationKey() {
  return [
    '#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionIncreaseNodeGroupsInGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionIncreaseNodeGroupsInGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=IncreaseNodeGroupsInGlobalReplicationGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionIncreaseNodeGroupsInGlobalReplicationGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']>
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
              ReturnType<
                (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=IncreaseNodeGroupsInGlobalReplicationGroup']['post']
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
    const mutationDefaults = getPostActionIncreaseNodeGroupsInGlobalReplicationGroupMutationOptions<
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

export function getActionIncreaseReplicaCountQueryKey(
  options: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=IncreaseReplicaCount', '/#Action=IncreaseReplicaCount', keyArgs] as const
}

export function getActionIncreaseReplicaCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionIncreaseReplicaCountQueryKey>
  >({
    queryKey: getActionIncreaseReplicaCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=IncreaseReplicaCount'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionIncreaseReplicaCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionIncreaseReplicaCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionIncreaseReplicaCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionIncreaseReplicaCountMutationKey() {
  return ['#Action=IncreaseReplicaCount', '/#Action=IncreaseReplicaCount', 'POST'] as const
}

export function getPostActionIncreaseReplicaCountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['post']>[0]
      options: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionIncreaseReplicaCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=IncreaseReplicaCount'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionIncreaseReplicaCount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=IncreaseReplicaCount']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['post']>[0]
            options: Parameters<(typeof client)['#Action=IncreaseReplicaCount']['post']>[1]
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
    const mutationDefaults = getPostActionIncreaseReplicaCountMutationOptions<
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

export function getActionListAllowedNodeTypeModificationsQueryKey(
  options: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListAllowedNodeTypeModifications',
    '/#Action=ListAllowedNodeTypeModifications',
    keyArgs,
  ] as const
}

export function getActionListAllowedNodeTypeModificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAllowedNodeTypeModificationsQueryKey>
  >({
    queryKey: getActionListAllowedNodeTypeModificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAllowedNodeTypeModifications'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionListAllowedNodeTypeModifications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListAllowedNodeTypeModificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListAllowedNodeTypeModificationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionListAllowedNodeTypeModificationsMutationKey() {
  return [
    '#Action=ListAllowedNodeTypeModifications',
    '/#Action=ListAllowedNodeTypeModifications',
    'POST',
  ] as const
}

export function getPostActionListAllowedNodeTypeModificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAllowedNodeTypeModificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAllowedNodeTypeModifications'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionListAllowedNodeTypeModifications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>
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
              ReturnType<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListAllowedNodeTypeModifications']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=ListAllowedNodeTypeModifications']['post']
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
    const mutationDefaults = getPostActionListAllowedNodeTypeModificationsMutationOptions<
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

export function getActionModifyCacheClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCacheCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyCacheCluster', '/#Action=ModifyCacheCluster', keyArgs] as const
}

export function getActionModifyCacheClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyCacheCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyCacheClusterQueryKey>
  >({
    queryKey: getActionModifyCacheClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyCacheCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyCacheCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyCacheClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCacheCluster']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionModifyCacheClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionModifyCacheClusterMutationKey() {
  return ['#Action=ModifyCacheCluster', '/#Action=ModifyCacheCluster', 'POST'] as const
}

export function getPostActionModifyCacheClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCacheCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCacheCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCacheClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCacheCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyCacheCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCacheCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCacheCluster']['post']>[1]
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
    const mutationDefaults = getPostActionModifyCacheClusterMutationOptions<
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

export function getActionModifyCacheParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyCacheParameterGroup',
    '/#Action=ModifyCacheParameterGroup',
    keyArgs,
  ] as const
}

export function getActionModifyCacheParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyCacheParameterGroupQueryKey>
  >({
    queryKey: getActionModifyCacheParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyCacheParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyCacheParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyCacheParameterGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyCacheParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionModifyCacheParameterGroupMutationKey() {
  return [
    '#Action=ModifyCacheParameterGroup',
    '/#Action=ModifyCacheParameterGroup',
    'POST',
  ] as const
}

export function getPostActionModifyCacheParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCacheParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCacheParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyCacheParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCacheParameterGroup']['post']>[1]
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
    const mutationDefaults = getPostActionModifyCacheParameterGroupMutationOptions<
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

export function getActionModifyCacheSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyCacheSubnetGroup', '/#Action=ModifyCacheSubnetGroup', keyArgs] as const
}

export function getActionModifyCacheSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyCacheSubnetGroupQueryKey>
  >({
    queryKey: getActionModifyCacheSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyCacheSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyCacheSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyCacheSubnetGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyCacheSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionModifyCacheSubnetGroupMutationKey() {
  return ['#Action=ModifyCacheSubnetGroup', '/#Action=ModifyCacheSubnetGroup', 'POST'] as const
}

export function getPostActionModifyCacheSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyCacheSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCacheSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyCacheSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCacheSubnetGroup']['post']>[1]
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
    const mutationDefaults = getPostActionModifyCacheSubnetGroupMutationOptions<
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

export function getActionModifyGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyGlobalReplicationGroup',
    '/#Action=ModifyGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionModifyGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionModifyGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionModifyGlobalReplicationGroupMutationKey() {
  return [
    '#Action=ModifyGlobalReplicationGroup',
    '/#Action=ModifyGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionModifyGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyGlobalReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyGlobalReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionModifyGlobalReplicationGroupMutationOptions<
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

export function getActionModifyReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyReplicationGroup', '/#Action=ModifyReplicationGroup', keyArgs] as const
}

export function getActionModifyReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyReplicationGroupQueryKey>
  >({
    queryKey: getActionModifyReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionModifyReplicationGroupMutationKey() {
  return ['#Action=ModifyReplicationGroup', '/#Action=ModifyReplicationGroup', 'POST'] as const
}

export function getPostActionModifyReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyReplicationGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyReplicationGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyReplicationGroup']['post']>[1]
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
    const mutationDefaults = getPostActionModifyReplicationGroupMutationOptions<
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

export function getActionModifyReplicationGroupShardConfigurationQueryKey(
  options: Parameters<
    (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyReplicationGroupShardConfiguration',
    '/#Action=ModifyReplicationGroupShardConfiguration',
    keyArgs,
  ] as const
}

export function getActionModifyReplicationGroupShardConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyReplicationGroupShardConfigurationQueryKey>
  >({
    queryKey: getActionModifyReplicationGroupShardConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyReplicationGroupShardConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyReplicationGroupShardConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>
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
              ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyReplicationGroupShardConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyReplicationGroupShardConfigurationQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostActionModifyReplicationGroupShardConfigurationMutationKey() {
  return [
    '#Action=ModifyReplicationGroupShardConfiguration',
    '/#Action=ModifyReplicationGroupShardConfiguration',
    'POST',
  ] as const
}

export function getPostActionModifyReplicationGroupShardConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyReplicationGroupShardConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyReplicationGroupShardConfiguration'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyReplicationGroupShardConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']>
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
              ReturnType<
                (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=ModifyReplicationGroupShardConfiguration']['post']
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
    const mutationDefaults = getPostActionModifyReplicationGroupShardConfigurationMutationOptions<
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

export function getActionModifyUserQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyUser', '/#Action=ModifyUser', keyArgs] as const
}

export function getActionModifyUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyUserQueryKey>
  >({
    queryKey: getActionModifyUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyUser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionModifyUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionModifyUserMutationKey() {
  return ['#Action=ModifyUser', '/#Action=ModifyUser', 'POST'] as const
}

export function getPostActionModifyUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyUser']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyUser']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyUser']['post']>[1]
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
    const mutationDefaults = getPostActionModifyUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionModifyUserGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyUserGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyUserGroup', '/#Action=ModifyUserGroup', keyArgs] as const
}

export function getActionModifyUserGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyUserGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyUserGroupQueryKey>
  >({
    queryKey: getActionModifyUserGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyUserGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionModifyUserGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionModifyUserGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyUserGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionModifyUserGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionModifyUserGroupMutationKey() {
  return ['#Action=ModifyUserGroup', '/#Action=ModifyUserGroup', 'POST'] as const
}

export function getPostActionModifyUserGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyUserGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyUserGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyUserGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyUserGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionModifyUserGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ModifyUserGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ModifyUserGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyUserGroup']['post']>[1]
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
    const mutationDefaults = getPostActionModifyUserGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionPurchaseReservedCacheNodesOfferingQueryKey(
  options: Parameters<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PurchaseReservedCacheNodesOffering',
    '/#Action=PurchaseReservedCacheNodesOffering',
    keyArgs,
  ] as const
}

export function getActionPurchaseReservedCacheNodesOfferingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPurchaseReservedCacheNodesOfferingQueryKey>
  >({
    queryKey: getActionPurchaseReservedCacheNodesOfferingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PurchaseReservedCacheNodesOffering'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionPurchaseReservedCacheNodesOffering<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>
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
              ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPurchaseReservedCacheNodesOfferingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionPurchaseReservedCacheNodesOfferingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionPurchaseReservedCacheNodesOfferingMutationKey() {
  return [
    '#Action=PurchaseReservedCacheNodesOffering',
    '/#Action=PurchaseReservedCacheNodesOffering',
    'POST',
  ] as const
}

export function getPostActionPurchaseReservedCacheNodesOfferingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPurchaseReservedCacheNodesOfferingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PurchaseReservedCacheNodesOffering'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionPurchaseReservedCacheNodesOffering<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>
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
              ReturnType<(typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=PurchaseReservedCacheNodesOffering']['post']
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
    const mutationDefaults = getPostActionPurchaseReservedCacheNodesOfferingMutationOptions<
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

export function getActionRebalanceSlotsInGlobalReplicationGroupQueryKey(
  options: Parameters<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RebalanceSlotsInGlobalReplicationGroup',
    '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    keyArgs,
  ] as const
}

export function getActionRebalanceSlotsInGlobalReplicationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRebalanceSlotsInGlobalReplicationGroupQueryKey>
  >({
    queryKey: getActionRebalanceSlotsInGlobalReplicationGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RebalanceSlotsInGlobalReplicationGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRebalanceSlotsInGlobalReplicationGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>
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
              ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRebalanceSlotsInGlobalReplicationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRebalanceSlotsInGlobalReplicationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionRebalanceSlotsInGlobalReplicationGroupMutationKey() {
  return [
    '#Action=RebalanceSlotsInGlobalReplicationGroup',
    '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    'POST',
  ] as const
}

export function getPostActionRebalanceSlotsInGlobalReplicationGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebalanceSlotsInGlobalReplicationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebalanceSlotsInGlobalReplicationGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRebalanceSlotsInGlobalReplicationGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']>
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
              ReturnType<(typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=RebalanceSlotsInGlobalReplicationGroup']['post']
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
    const mutationDefaults = getPostActionRebalanceSlotsInGlobalReplicationGroupMutationOptions<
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

export function getActionRebootCacheClusterQueryKey(
  options: Parameters<(typeof client)['#Action=RebootCacheCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebootCacheCluster', '/#Action=RebootCacheCluster', keyArgs] as const
}

export function getActionRebootCacheClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RebootCacheCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRebootCacheClusterQueryKey>
  >({
    queryKey: getActionRebootCacheClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RebootCacheCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRebootCacheCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRebootCacheClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebootCacheCluster']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRebootCacheClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionRebootCacheClusterMutationKey() {
  return ['#Action=RebootCacheCluster', '/#Action=RebootCacheCluster', 'POST'] as const
}

export function getPostActionRebootCacheClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebootCacheCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebootCacheCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebootCacheClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebootCacheCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRebootCacheCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RebootCacheCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RebootCacheCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=RebootCacheCluster']['post']>[1]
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
    const mutationDefaults = getPostActionRebootCacheClusterMutationOptions<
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

export function getActionRemoveTagsFromResourceQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveTagsFromResource', '/#Action=RemoveTagsFromResource', keyArgs] as const
}

export function getActionRemoveTagsFromResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveTagsFromResourceQueryKey>
  >({
    queryKey: getActionRemoveTagsFromResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveTagsFromResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRemoveTagsFromResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRemoveTagsFromResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveTagsFromResource']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRemoveTagsFromResourceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionRemoveTagsFromResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTagsFromResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionRemoveTagsFromResourceMutationOptions<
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

export function getActionResetCacheParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResetCacheParameterGroup', '/#Action=ResetCacheParameterGroup', keyArgs] as const
}

export function getActionResetCacheParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResetCacheParameterGroupQueryKey>
  >({
    queryKey: getActionResetCacheParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResetCacheParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionResetCacheParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionResetCacheParameterGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionResetCacheParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionResetCacheParameterGroupMutationKey() {
  return ['#Action=ResetCacheParameterGroup', '/#Action=ResetCacheParameterGroup', 'POST'] as const
}

export function getPostActionResetCacheParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResetCacheParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResetCacheParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionResetCacheParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ResetCacheParameterGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResetCacheParameterGroup']['post']>[1]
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
    const mutationDefaults = getPostActionResetCacheParameterGroupMutationOptions<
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

export function getActionRevokeCacheSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RevokeCacheSecurityGroupIngress',
    '/#Action=RevokeCacheSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionRevokeCacheSecurityGroupIngressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRevokeCacheSecurityGroupIngressQueryKey>
  >({
    queryKey: getActionRevokeCacheSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RevokeCacheSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionRevokeCacheSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRevokeCacheSecurityGroupIngressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRevokeCacheSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionRevokeCacheSecurityGroupIngressMutationKey() {
  return [
    '#Action=RevokeCacheSecurityGroupIngress',
    '/#Action=RevokeCacheSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionRevokeCacheSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRevokeCacheSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RevokeCacheSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostActionRevokeCacheSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>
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
            Awaited<ReturnType<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=RevokeCacheSecurityGroupIngress']['post']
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
    const mutationDefaults = getPostActionRevokeCacheSecurityGroupIngressMutationOptions<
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

export function getActionStartMigrationQueryKey(
  options: Parameters<(typeof client)['#Action=StartMigration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=StartMigration', '/#Action=StartMigration', keyArgs] as const
}

export function getActionStartMigrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=StartMigration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionStartMigrationQueryKey>
  >({
    queryKey: getActionStartMigrationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=StartMigration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionStartMigration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMigration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStartMigrationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=StartMigration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionStartMigrationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionStartMigrationMutationKey() {
  return ['#Action=StartMigration', '/#Action=StartMigration', 'POST'] as const
}

export function getPostActionStartMigrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=StartMigration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=StartMigration']['post']>[0]
      options: Parameters<(typeof client)['#Action=StartMigration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionStartMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=StartMigration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionStartMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=StartMigration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=StartMigration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=StartMigration']['post']>[0]
            options: Parameters<(typeof client)['#Action=StartMigration']['post']>[1]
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
    const mutationDefaults = getPostActionStartMigrationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionTestFailoverQueryKey(
  options: Parameters<(typeof client)['#Action=TestFailover']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TestFailover', '/#Action=TestFailover', keyArgs] as const
}

export function getActionTestFailoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TestFailover']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTestFailoverQueryKey>
  >({
    queryKey: getActionTestFailoverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TestFailover'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionTestFailover<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TestFailover']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionTestFailoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestFailover']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionTestFailoverQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionTestFailoverMutationKey() {
  return ['#Action=TestFailover', '/#Action=TestFailover', 'POST'] as const
}

export function getPostActionTestFailoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestFailover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TestFailover']['post']>[0]
      options: Parameters<(typeof client)['#Action=TestFailover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTestFailoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TestFailover'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionTestFailover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestFailover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TestFailover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=TestFailover']['post']>[0]
            options: Parameters<(typeof client)['#Action=TestFailover']['post']>[1]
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
    const mutationDefaults = getPostActionTestFailoverMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
