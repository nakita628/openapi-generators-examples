import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAddLFTagsToResourceKey() {
  return ['AddLFTagsToResource'] as const
}

export function getAssumeDecoratedRoleWithSAMLKey() {
  return ['AssumeDecoratedRoleWithSAML'] as const
}

export function getBatchGrantPermissionsKey() {
  return ['BatchGrantPermissions'] as const
}

export function getBatchRevokePermissionsKey() {
  return ['BatchRevokePermissions'] as const
}

export function getCancelTransactionKey() {
  return ['CancelTransaction'] as const
}

export function getCommitTransactionKey() {
  return ['CommitTransaction'] as const
}

export function getCreateDataCellsFilterKey() {
  return ['CreateDataCellsFilter'] as const
}

export function getCreateLFTagKey() {
  return ['CreateLFTag'] as const
}

export function getDeleteDataCellsFilterKey() {
  return ['DeleteDataCellsFilter'] as const
}

export function getDeleteLFTagKey() {
  return ['DeleteLFTag'] as const
}

export function getDeleteObjectsOnCancelKey() {
  return ['DeleteObjectsOnCancel'] as const
}

export function getDeregisterResourceKey() {
  return ['DeregisterResource'] as const
}

export function getDescribeResourceKey() {
  return ['DescribeResource'] as const
}

export function getDescribeTransactionKey() {
  return ['DescribeTransaction'] as const
}

export function getExtendTransactionKey() {
  return ['ExtendTransaction'] as const
}

export function getGetDataCellsFilterKey() {
  return ['GetDataCellsFilter'] as const
}

export function getGetDataLakeSettingsKey() {
  return ['GetDataLakeSettings'] as const
}

export function getGetEffectivePermissionsForPathKey() {
  return ['GetEffectivePermissionsForPath'] as const
}

export function getGetLFTagKey() {
  return ['GetLFTag'] as const
}

export function getGetQueryStateKey() {
  return ['GetQueryState'] as const
}

export function getGetQueryStatisticsKey() {
  return ['GetQueryStatistics'] as const
}

export function getGetResourceLFTagsKey() {
  return ['GetResourceLFTags'] as const
}

export function getGetTableObjectsKey() {
  return ['GetTableObjects'] as const
}

export function getGetTemporaryGluePartitionCredentialsKey() {
  return ['GetTemporaryGluePartitionCredentials'] as const
}

export function getGetTemporaryGlueTableCredentialsKey() {
  return ['GetTemporaryGlueTableCredentials'] as const
}

export function getGetWorkUnitResultsKey() {
  return ['GetWorkUnitResults'] as const
}

export function getGetWorkUnitsKey() {
  return ['GetWorkUnits'] as const
}

export function getGrantPermissionsKey() {
  return ['GrantPermissions'] as const
}

export function getListDataCellsFilterKey() {
  return ['ListDataCellsFilter'] as const
}

export function getListLFTagsKey() {
  return ['ListLFTags'] as const
}

export function getListPermissionsKey() {
  return ['ListPermissions'] as const
}

export function getListResourcesKey() {
  return ['ListResources'] as const
}

export function getListTableStorageOptimizersKey() {
  return ['ListTableStorageOptimizers'] as const
}

export function getListTransactionsKey() {
  return ['ListTransactions'] as const
}

export function getPutDataLakeSettingsKey() {
  return ['PutDataLakeSettings'] as const
}

export function getRegisterResourceKey() {
  return ['RegisterResource'] as const
}

export function getRemoveLFTagsFromResourceKey() {
  return ['RemoveLFTagsFromResource'] as const
}

export function getRevokePermissionsKey() {
  return ['RevokePermissions'] as const
}

export function getSearchDatabasesByLFTagsKey() {
  return ['SearchDatabasesByLFTags'] as const
}

export function getSearchTablesByLFTagsKey() {
  return ['SearchTablesByLFTags'] as const
}

export function getStartQueryPlanningKey() {
  return ['StartQueryPlanning'] as const
}

export function getStartTransactionKey() {
  return ['StartTransaction'] as const
}

export function getUpdateDataCellsFilterKey() {
  return ['UpdateDataCellsFilter'] as const
}

export function getUpdateLFTagKey() {
  return ['UpdateLFTag'] as const
}

export function getUpdateResourceKey() {
  return ['UpdateResource'] as const
}

export function getUpdateTableObjectsKey() {
  return ['UpdateTableObjects'] as const
}

export function getUpdateTableStorageOptimizerKey() {
  return ['UpdateTableStorageOptimizer'] as const
}

export function getPostAddLFTagsToResourceMutationKey() {
  return ['AddLFTagsToResource', '/AddLFTagsToResource', 'POST'] as const
}

export function getPostAddLFTagsToResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.AddLFTagsToResource.post>[0]
      options?: Parameters<typeof client.AddLFTagsToResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddLFTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AddLFTagsToResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddLFTagsToResource<
  TError = Exclude<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.AddLFTagsToResource.post>[0]
            options?: Parameters<typeof client.AddLFTagsToResource.post>[1]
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
    const mutationDefaults = getPostAddLFTagsToResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssumeDecoratedRoleWithSAMLMutationKey() {
  return ['AssumeDecoratedRoleWithSAML', '/AssumeDecoratedRoleWithSAML', 'POST'] as const
}

export function getPostAssumeDecoratedRoleWithSAMLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[0]
      options?: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssumeDecoratedRoleWithSAMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AssumeDecoratedRoleWithSAML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssumeDecoratedRoleWithSAML<
  TError = Exclude<
    Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[0]
            options?: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[1]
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
    const mutationDefaults = getPostAssumeDecoratedRoleWithSAMLMutationOptions<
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

export function getPostBatchGrantPermissionsMutationKey() {
  return ['BatchGrantPermissions', '/BatchGrantPermissions', 'POST'] as const
}

export function getPostBatchGrantPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchGrantPermissions.post>[0]
      options?: Parameters<typeof client.BatchGrantPermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchGrantPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchGrantPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchGrantPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BatchGrantPermissions.post>[0]
            options?: Parameters<typeof client.BatchGrantPermissions.post>[1]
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
    const mutationDefaults = getPostBatchGrantPermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBatchRevokePermissionsMutationKey() {
  return ['BatchRevokePermissions', '/BatchRevokePermissions', 'POST'] as const
}

export function getPostBatchRevokePermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.BatchRevokePermissions.post>[0]
      options?: Parameters<typeof client.BatchRevokePermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchRevokePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchRevokePermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchRevokePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BatchRevokePermissions.post>[0]
            options?: Parameters<typeof client.BatchRevokePermissions.post>[1]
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
    const mutationDefaults = getPostBatchRevokePermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelTransactionMutationKey() {
  return ['CancelTransaction', '/CancelTransaction', 'POST'] as const
}

export function getPostCancelTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CancelTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CancelTransaction.post>[0]
      options?: Parameters<typeof client.CancelTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CancelTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CancelTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CancelTransaction.post>[0]
            options?: Parameters<typeof client.CancelTransaction.post>[1]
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
    const mutationDefaults = getPostCancelTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommitTransactionMutationKey() {
  return ['CommitTransaction', '/CommitTransaction', 'POST'] as const
}

export function getPostCommitTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CommitTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CommitTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CommitTransaction.post>[0]
      options?: Parameters<typeof client.CommitTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommitTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CommitTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommitTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.CommitTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CommitTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CommitTransaction.post>[0]
            options?: Parameters<typeof client.CommitTransaction.post>[1]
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
    const mutationDefaults = getPostCommitTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateDataCellsFilterMutationKey() {
  return ['CreateDataCellsFilter', '/CreateDataCellsFilter', 'POST'] as const
}

export function getPostCreateDataCellsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateDataCellsFilter.post>[0]
      options?: Parameters<typeof client.CreateDataCellsFilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateDataCellsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateDataCellsFilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateDataCellsFilter.post>[0]
            options?: Parameters<typeof client.CreateDataCellsFilter.post>[1]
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
    const mutationDefaults = getPostCreateDataCellsFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateLFTagMutationKey() {
  return ['CreateLFTag', '/CreateLFTag', 'POST'] as const
}

export function getPostCreateLFTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateLFTag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateLFTag.post>[0]
      options?: Parameters<typeof client.CreateLFTag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateLFTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateLFTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateLFTag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateLFTag.post>[0]
            options?: Parameters<typeof client.CreateLFTag.post>[1]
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
    const mutationDefaults = getPostCreateLFTagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteDataCellsFilterMutationKey() {
  return ['DeleteDataCellsFilter', '/DeleteDataCellsFilter', 'POST'] as const
}

export function getPostDeleteDataCellsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteDataCellsFilter.post>[0]
      options?: Parameters<typeof client.DeleteDataCellsFilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteDataCellsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteDataCellsFilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteDataCellsFilter.post>[0]
            options?: Parameters<typeof client.DeleteDataCellsFilter.post>[1]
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
    const mutationDefaults = getPostDeleteDataCellsFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteLFTagMutationKey() {
  return ['DeleteLFTag', '/DeleteLFTag', 'POST'] as const
}

export function getPostDeleteLFTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteLFTag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteLFTag.post>[0]
      options?: Parameters<typeof client.DeleteLFTag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteLFTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteLFTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteLFTag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteLFTag.post>[0]
            options?: Parameters<typeof client.DeleteLFTag.post>[1]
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
    const mutationDefaults = getPostDeleteLFTagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteObjectsOnCancelMutationKey() {
  return ['DeleteObjectsOnCancel', '/DeleteObjectsOnCancel', 'POST'] as const
}

export function getPostDeleteObjectsOnCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteObjectsOnCancel.post>[0]
      options?: Parameters<typeof client.DeleteObjectsOnCancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteObjectsOnCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteObjectsOnCancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteObjectsOnCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteObjectsOnCancel.post>[0]
            options?: Parameters<typeof client.DeleteObjectsOnCancel.post>[1]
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
    const mutationDefaults = getPostDeleteObjectsOnCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeregisterResourceMutationKey() {
  return ['DeregisterResource', '/DeregisterResource', 'POST'] as const
}

export function getPostDeregisterResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeregisterResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeregisterResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeregisterResource.post>[0]
      options?: Parameters<typeof client.DeregisterResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeregisterResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeregisterResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeregisterResource<
  TError = Exclude<Awaited<ReturnType<typeof client.DeregisterResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeregisterResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeregisterResource.post>[0]
            options?: Parameters<typeof client.DeregisterResource.post>[1]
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
    const mutationDefaults = getPostDeregisterResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeResourceMutationKey() {
  return ['DescribeResource', '/DescribeResource', 'POST'] as const
}

export function getPostDescribeResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeResource.post>[0]
      options?: Parameters<typeof client.DescribeResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeResource<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeResource.post>[0]
            options?: Parameters<typeof client.DescribeResource.post>[1]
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
    const mutationDefaults = getPostDescribeResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeTransactionMutationKey() {
  return ['DescribeTransaction', '/DescribeTransaction', 'POST'] as const
}

export function getPostDescribeTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeTransaction.post>[0]
      options?: Parameters<typeof client.DescribeTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeTransaction.post>[0]
            options?: Parameters<typeof client.DescribeTransaction.post>[1]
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
    const mutationDefaults = getPostDescribeTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExtendTransactionMutationKey() {
  return ['ExtendTransaction', '/ExtendTransaction', 'POST'] as const
}

export function getPostExtendTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ExtendTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ExtendTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ExtendTransaction.post>[0]
      options?: Parameters<typeof client.ExtendTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ExtendTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExtendTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.ExtendTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ExtendTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ExtendTransaction.post>[0]
            options?: Parameters<typeof client.ExtendTransaction.post>[1]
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
    const mutationDefaults = getPostExtendTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetDataCellsFilterMutationKey() {
  return ['GetDataCellsFilter', '/GetDataCellsFilter', 'POST'] as const
}

export function getPostGetDataCellsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetDataCellsFilter.post>[0]
      options?: Parameters<typeof client.GetDataCellsFilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDataCellsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetDataCellsFilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetDataCellsFilter.post>[0]
            options?: Parameters<typeof client.GetDataCellsFilter.post>[1]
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
    const mutationDefaults = getPostGetDataCellsFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetDataLakeSettingsMutationKey() {
  return ['GetDataLakeSettings', '/GetDataLakeSettings', 'POST'] as const
}

export function getPostGetDataLakeSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetDataLakeSettings.post>[0]
      options?: Parameters<typeof client.GetDataLakeSettings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDataLakeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetDataLakeSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDataLakeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetDataLakeSettings.post>[0]
            options?: Parameters<typeof client.GetDataLakeSettings.post>[1]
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
    const mutationDefaults = getPostGetDataLakeSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetEffectivePermissionsForPathMutationKey() {
  return ['GetEffectivePermissionsForPath', '/GetEffectivePermissionsForPath', 'POST'] as const
}

export function getPostGetEffectivePermissionsForPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetEffectivePermissionsForPath.post>[0]
      options?: Parameters<typeof client.GetEffectivePermissionsForPath.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetEffectivePermissionsForPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetEffectivePermissionsForPath.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetEffectivePermissionsForPath<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetEffectivePermissionsForPath.post>[0]
            options?: Parameters<typeof client.GetEffectivePermissionsForPath.post>[1]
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
    const mutationDefaults = getPostGetEffectivePermissionsForPathMutationOptions<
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

export function getPostGetLFTagMutationKey() {
  return ['GetLFTag', '/GetLFTag', 'POST'] as const
}

export function getPostGetLFTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetLFTag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetLFTag.post>[0]
      options?: Parameters<typeof client.GetLFTag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetLFTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetLFTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetLFTag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetLFTag.post>[0]
            options?: Parameters<typeof client.GetLFTag.post>[1]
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
    const mutationDefaults = getPostGetLFTagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetQueryStateMutationKey() {
  return ['GetQueryState', '/GetQueryState', 'POST'] as const
}

export function getPostGetQueryStateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryState.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetQueryState.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetQueryState.post>[0]
      options?: Parameters<typeof client.GetQueryState.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetQueryStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetQueryState.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetQueryState<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryState.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetQueryState.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetQueryState.post>[0]
            options?: Parameters<typeof client.GetQueryState.post>[1]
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
    const mutationDefaults = getPostGetQueryStateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetQueryStatisticsMutationKey() {
  return ['GetQueryStatistics', '/GetQueryStatistics', 'POST'] as const
}

export function getPostGetQueryStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetQueryStatistics.post>[0]
      options?: Parameters<typeof client.GetQueryStatistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetQueryStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetQueryStatistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetQueryStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetQueryStatistics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetQueryStatistics.post>[0]
            options?: Parameters<typeof client.GetQueryStatistics.post>[1]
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
    const mutationDefaults = getPostGetQueryStatisticsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetResourceLFTagsMutationKey() {
  return ['GetResourceLFTags', '/GetResourceLFTags', 'POST'] as const
}

export function getPostGetResourceLFTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetResourceLFTags.post>[0]
      options?: Parameters<typeof client.GetResourceLFTags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetResourceLFTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetResourceLFTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetResourceLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetResourceLFTags.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetResourceLFTags.post>[0]
            options?: Parameters<typeof client.GetResourceLFTags.post>[1]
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
    const mutationDefaults = getPostGetResourceLFTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTableObjectsMutationKey() {
  return ['GetTableObjects', '/GetTableObjects', 'POST'] as const
}

export function getPostGetTableObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetTableObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetTableObjects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetTableObjects.post>[0]
      options?: Parameters<typeof client.GetTableObjects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTableObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetTableObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTableObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.GetTableObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetTableObjects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetTableObjects.post>[0]
            options?: Parameters<typeof client.GetTableObjects.post>[1]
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
    const mutationDefaults = getPostGetTableObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTemporaryGluePartitionCredentialsMutationKey() {
  return [
    'GetTemporaryGluePartitionCredentials',
    '/GetTemporaryGluePartitionCredentials',
    'POST',
  ] as const
}

export function getPostGetTemporaryGluePartitionCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[0]
      options?: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTemporaryGluePartitionCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetTemporaryGluePartitionCredentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTemporaryGluePartitionCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[0]
            options?: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[1]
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
    const mutationDefaults = getPostGetTemporaryGluePartitionCredentialsMutationOptions<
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

export function getPostGetTemporaryGlueTableCredentialsMutationKey() {
  return ['GetTemporaryGlueTableCredentials', '/GetTemporaryGlueTableCredentials', 'POST'] as const
}

export function getPostGetTemporaryGlueTableCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[0]
      options?: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTemporaryGlueTableCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetTemporaryGlueTableCredentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTemporaryGlueTableCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[0]
            options?: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[1]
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
    const mutationDefaults = getPostGetTemporaryGlueTableCredentialsMutationOptions<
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

export function getPostGetWorkUnitResultsMutationKey() {
  return ['GetWorkUnitResults', '/GetWorkUnitResults', 'POST'] as const
}

export function getPostGetWorkUnitResultsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetWorkUnitResults.post>[0]
      options?: Parameters<typeof client.GetWorkUnitResults.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetWorkUnitResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetWorkUnitResults.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetWorkUnitResults<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetWorkUnitResults.post>[0]
            options?: Parameters<typeof client.GetWorkUnitResults.post>[1]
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
    const mutationDefaults = getPostGetWorkUnitResultsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetWorkUnitsMutationKey() {
  return ['GetWorkUnits', '/GetWorkUnits', 'POST'] as const
}

export function getPostGetWorkUnitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetWorkUnits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetWorkUnits.post>[0]
      options?: Parameters<typeof client.GetWorkUnits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetWorkUnitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetWorkUnits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetWorkUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetWorkUnits.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetWorkUnits.post>[0]
            options?: Parameters<typeof client.GetWorkUnits.post>[1]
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
    const mutationDefaults = getPostGetWorkUnitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrantPermissionsMutationKey() {
  return ['GrantPermissions', '/GrantPermissions', 'POST'] as const
}

export function getPostGrantPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GrantPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GrantPermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GrantPermissions.post>[0]
      options?: Parameters<typeof client.GrantPermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrantPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GrantPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrantPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.GrantPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GrantPermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GrantPermissions.post>[0]
            options?: Parameters<typeof client.GrantPermissions.post>[1]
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
    const mutationDefaults = getPostGrantPermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListDataCellsFilterMutationKey() {
  return ['ListDataCellsFilter', '/ListDataCellsFilter', 'POST'] as const
}

export function getPostListDataCellsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListDataCellsFilter.post>[0]
      options?: Parameters<typeof client.ListDataCellsFilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListDataCellsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListDataCellsFilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListDataCellsFilter.post>[0]
            options?: Parameters<typeof client.ListDataCellsFilter.post>[1]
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
    const mutationDefaults = getPostListDataCellsFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListLFTagsMutationKey() {
  return ['ListLFTags', '/ListLFTags', 'POST'] as const
}

export function getPostListLFTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListLFTags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListLFTags.post>[0]
      options?: Parameters<typeof client.ListLFTags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListLFTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListLFTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.ListLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListLFTags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListLFTags.post>[0]
            options?: Parameters<typeof client.ListLFTags.post>[1]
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
    const mutationDefaults = getPostListLFTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListPermissionsMutationKey() {
  return ['ListPermissions', '/ListPermissions', 'POST'] as const
}

export function getPostListPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListPermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListPermissions.post>[0]
      options?: Parameters<typeof client.ListPermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListPermissions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListPermissions.post>[0]
            options?: Parameters<typeof client.ListPermissions.post>[1]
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
    const mutationDefaults = getPostListPermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListResourcesMutationKey() {
  return ['ListResources', '/ListResources', 'POST'] as const
}

export function getPostListResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListResources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListResources.post>[0]
      options?: Parameters<typeof client.ListResources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListResources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListResources<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListResources.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListResources.post>[0]
            options?: Parameters<typeof client.ListResources.post>[1]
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
    const mutationDefaults = getPostListResourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTableStorageOptimizersMutationKey() {
  return ['ListTableStorageOptimizers', '/ListTableStorageOptimizers', 'POST'] as const
}

export function getPostListTableStorageOptimizersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListTableStorageOptimizers.post>[0]
      options?: Parameters<typeof client.ListTableStorageOptimizers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTableStorageOptimizersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTableStorageOptimizers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTableStorageOptimizers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTableStorageOptimizers.post>[0]
            options?: Parameters<typeof client.ListTableStorageOptimizers.post>[1]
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
    const mutationDefaults = getPostListTableStorageOptimizersMutationOptions<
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

export function getPostListTransactionsMutationKey() {
  return ['ListTransactions', '/ListTransactions', 'POST'] as const
}

export function getPostListTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTransactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTransactions.post>[0]
      options?: Parameters<typeof client.ListTransactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTransactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTransactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTransactions.post>[0]
            options?: Parameters<typeof client.ListTransactions.post>[1]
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
    const mutationDefaults = getPostListTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPutDataLakeSettingsMutationKey() {
  return ['PutDataLakeSettings', '/PutDataLakeSettings', 'POST'] as const
}

export function getPostPutDataLakeSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutDataLakeSettings.post>[0]
      options?: Parameters<typeof client.PutDataLakeSettings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutDataLakeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutDataLakeSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPutDataLakeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PutDataLakeSettings.post>[0]
            options?: Parameters<typeof client.PutDataLakeSettings.post>[1]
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
    const mutationDefaults = getPostPutDataLakeSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegisterResourceMutationKey() {
  return ['RegisterResource', '/RegisterResource', 'POST'] as const
}

export function getPostRegisterResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RegisterResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RegisterResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RegisterResource.post>[0]
      options?: Parameters<typeof client.RegisterResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RegisterResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegisterResource<
  TError = Exclude<Awaited<ReturnType<typeof client.RegisterResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RegisterResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RegisterResource.post>[0]
            options?: Parameters<typeof client.RegisterResource.post>[1]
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
    const mutationDefaults = getPostRegisterResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRemoveLFTagsFromResourceMutationKey() {
  return ['RemoveLFTagsFromResource', '/RemoveLFTagsFromResource', 'POST'] as const
}

export function getPostRemoveLFTagsFromResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.RemoveLFTagsFromResource.post>[0]
      options?: Parameters<typeof client.RemoveLFTagsFromResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoveLFTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RemoveLFTagsFromResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemoveLFTagsFromResource<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RemoveLFTagsFromResource.post>[0]
            options?: Parameters<typeof client.RemoveLFTagsFromResource.post>[1]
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
    const mutationDefaults = getPostRemoveLFTagsFromResourceMutationOptions<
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

export function getPostRevokePermissionsMutationKey() {
  return ['RevokePermissions', '/RevokePermissions', 'POST'] as const
}

export function getPostRevokePermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RevokePermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RevokePermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RevokePermissions.post>[0]
      options?: Parameters<typeof client.RevokePermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevokePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RevokePermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevokePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.RevokePermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RevokePermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RevokePermissions.post>[0]
            options?: Parameters<typeof client.RevokePermissions.post>[1]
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
    const mutationDefaults = getPostRevokePermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSearchDatabasesByLFTagsMutationKey() {
  return ['SearchDatabasesByLFTags', '/SearchDatabasesByLFTags', 'POST'] as const
}

export function getPostSearchDatabasesByLFTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SearchDatabasesByLFTags.post>[0]
      options?: Parameters<typeof client.SearchDatabasesByLFTags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchDatabasesByLFTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SearchDatabasesByLFTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchDatabasesByLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SearchDatabasesByLFTags.post>[0]
            options?: Parameters<typeof client.SearchDatabasesByLFTags.post>[1]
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
    const mutationDefaults = getPostSearchDatabasesByLFTagsMutationOptions<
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

export function getPostSearchTablesByLFTagsMutationKey() {
  return ['SearchTablesByLFTags', '/SearchTablesByLFTags', 'POST'] as const
}

export function getPostSearchTablesByLFTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SearchTablesByLFTags.post>[0]
      options?: Parameters<typeof client.SearchTablesByLFTags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchTablesByLFTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SearchTablesByLFTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchTablesByLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SearchTablesByLFTags.post>[0]
            options?: Parameters<typeof client.SearchTablesByLFTags.post>[1]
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
    const mutationDefaults = getPostSearchTablesByLFTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartQueryPlanningMutationKey() {
  return ['StartQueryPlanning', '/StartQueryPlanning', 'POST'] as const
}

export function getPostStartQueryPlanningMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartQueryPlanning.post>[0]
      options?: Parameters<typeof client.StartQueryPlanning.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartQueryPlanningMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartQueryPlanning.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartQueryPlanning<
  TError = Exclude<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.StartQueryPlanning.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.StartQueryPlanning.post>[0]
            options?: Parameters<typeof client.StartQueryPlanning.post>[1]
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
    const mutationDefaults = getPostStartQueryPlanningMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartTransactionMutationKey() {
  return ['StartTransaction', '/StartTransaction', 'POST'] as const
}

export function getPostStartTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartTransaction.post>[0]
      options?: Parameters<typeof client.StartTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.StartTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.StartTransaction.post>[0]
            options?: Parameters<typeof client.StartTransaction.post>[1]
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
    const mutationDefaults = getPostStartTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateDataCellsFilterMutationKey() {
  return ['UpdateDataCellsFilter', '/UpdateDataCellsFilter', 'POST'] as const
}

export function getPostUpdateDataCellsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateDataCellsFilter.post>[0]
      options?: Parameters<typeof client.UpdateDataCellsFilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateDataCellsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateDataCellsFilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateDataCellsFilter.post>[0]
            options?: Parameters<typeof client.UpdateDataCellsFilter.post>[1]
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
    const mutationDefaults = getPostUpdateDataCellsFilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateLFTagMutationKey() {
  return ['UpdateLFTag', '/UpdateLFTag', 'POST'] as const
}

export function getPostUpdateLFTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateLFTag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateLFTag.post>[0]
      options?: Parameters<typeof client.UpdateLFTag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateLFTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateLFTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateLFTag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateLFTag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateLFTag.post>[0]
            options?: Parameters<typeof client.UpdateLFTag.post>[1]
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
    const mutationDefaults = getPostUpdateLFTagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateResourceMutationKey() {
  return ['UpdateResource', '/UpdateResource', 'POST'] as const
}

export function getPostUpdateResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateResource.post>[0]
      options?: Parameters<typeof client.UpdateResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateResource.post>[0]
            options?: Parameters<typeof client.UpdateResource.post>[1]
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
    const mutationDefaults = getPostUpdateResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateTableObjectsMutationKey() {
  return ['UpdateTableObjects', '/UpdateTableObjects', 'POST'] as const
}

export function getPostUpdateTableObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateTableObjects.post>[0]
      options?: Parameters<typeof client.UpdateTableObjects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateTableObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateTableObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateTableObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateTableObjects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateTableObjects.post>[0]
            options?: Parameters<typeof client.UpdateTableObjects.post>[1]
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
    const mutationDefaults = getPostUpdateTableObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateTableStorageOptimizerMutationKey() {
  return ['UpdateTableStorageOptimizer', '/UpdateTableStorageOptimizer', 'POST'] as const
}

export function getPostUpdateTableStorageOptimizerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateTableStorageOptimizer.post>[0]
      options?: Parameters<typeof client.UpdateTableStorageOptimizer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateTableStorageOptimizerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateTableStorageOptimizer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateTableStorageOptimizer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateTableStorageOptimizer.post>[0]
            options?: Parameters<typeof client.UpdateTableStorageOptimizer.post>[1]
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
    const mutationDefaults = getPostUpdateTableStorageOptimizerMutationOptions<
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
