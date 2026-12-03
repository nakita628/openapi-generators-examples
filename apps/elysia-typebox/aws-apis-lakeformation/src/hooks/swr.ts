import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAddLFTagsToResourceKey() {
  return ['AddLFTagsToResource', '/AddLFTagsToResource', 'POST'] as const
}

export function usePostAddLFTagsToResource<
  TError = Exclude<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.AddLFTagsToResource.post>[0]
      options?: Parameters<typeof client.AddLFTagsToResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddLFTagsToResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.AddLFTagsToResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.AddLFTagsToResource.post>[0]
        options?: Parameters<typeof client.AddLFTagsToResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.AddLFTagsToResource.post>[0]
            options?: Parameters<typeof client.AddLFTagsToResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.AddLFTagsToResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssumeDecoratedRoleWithSAMLKey() {
  return ['AssumeDecoratedRoleWithSAML', '/AssumeDecoratedRoleWithSAML', 'POST'] as const
}

export function usePostAssumeDecoratedRoleWithSAML<
  TError = Exclude<
    Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[0]
      options?: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssumeDecoratedRoleWithSAMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.AssumeDecoratedRoleWithSAML.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[0]
        options?: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[0]
            options?: Parameters<typeof client.AssumeDecoratedRoleWithSAML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.AssumeDecoratedRoleWithSAML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchGrantPermissionsKey() {
  return ['BatchGrantPermissions', '/BatchGrantPermissions', 'POST'] as const
}

export function usePostBatchGrantPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchGrantPermissions.post>[0]
      options?: Parameters<typeof client.BatchGrantPermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchGrantPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.BatchGrantPermissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchGrantPermissions.post>[0]
        options?: Parameters<typeof client.BatchGrantPermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchGrantPermissions.post>[0]
            options?: Parameters<typeof client.BatchGrantPermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchGrantPermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchRevokePermissionsKey() {
  return ['BatchRevokePermissions', '/BatchRevokePermissions', 'POST'] as const
}

export function usePostBatchRevokePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchRevokePermissions.post>[0]
      options?: Parameters<typeof client.BatchRevokePermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchRevokePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.BatchRevokePermissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchRevokePermissions.post>[0]
        options?: Parameters<typeof client.BatchRevokePermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchRevokePermissions.post>[0]
            options?: Parameters<typeof client.BatchRevokePermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchRevokePermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelTransactionKey() {
  return ['CancelTransaction', '/CancelTransaction', 'POST'] as const
}

export function usePostCancelTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CancelTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CancelTransaction.post>[0]
      options?: Parameters<typeof client.CancelTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CancelTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CancelTransaction.post>[0]
        options?: Parameters<typeof client.CancelTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CancelTransaction.post>[0]
            options?: Parameters<typeof client.CancelTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CancelTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommitTransactionKey() {
  return ['CommitTransaction', '/CommitTransaction', 'POST'] as const
}

export function usePostCommitTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.CommitTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CommitTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CommitTransaction.post>[0]
      options?: Parameters<typeof client.CommitTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommitTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CommitTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CommitTransaction.post>[0]
        options?: Parameters<typeof client.CommitTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CommitTransaction.post>[0]
            options?: Parameters<typeof client.CommitTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CommitTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateDataCellsFilterKey() {
  return ['CreateDataCellsFilter', '/CreateDataCellsFilter', 'POST'] as const
}

export function usePostCreateDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateDataCellsFilter.post>[0]
      options?: Parameters<typeof client.CreateDataCellsFilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateDataCellsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateDataCellsFilter.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateDataCellsFilter.post>[0]
        options?: Parameters<typeof client.CreateDataCellsFilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateDataCellsFilter.post>[0]
            options?: Parameters<typeof client.CreateDataCellsFilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateDataCellsFilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateLFTagKey() {
  return ['CreateLFTag', '/CreateLFTag', 'POST'] as const
}

export function usePostCreateLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateLFTag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateLFTag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateLFTag.post>[0]
      options?: Parameters<typeof client.CreateLFTag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateLFTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateLFTag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateLFTag.post>[0]
        options?: Parameters<typeof client.CreateLFTag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateLFTag.post>[0]
            options?: Parameters<typeof client.CreateLFTag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateLFTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteDataCellsFilterKey() {
  return ['DeleteDataCellsFilter', '/DeleteDataCellsFilter', 'POST'] as const
}

export function usePostDeleteDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteDataCellsFilter.post>[0]
      options?: Parameters<typeof client.DeleteDataCellsFilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteDataCellsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteDataCellsFilter.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteDataCellsFilter.post>[0]
        options?: Parameters<typeof client.DeleteDataCellsFilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteDataCellsFilter.post>[0]
            options?: Parameters<typeof client.DeleteDataCellsFilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteDataCellsFilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteLFTagKey() {
  return ['DeleteLFTag', '/DeleteLFTag', 'POST'] as const
}

export function usePostDeleteLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteLFTag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteLFTag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteLFTag.post>[0]
      options?: Parameters<typeof client.DeleteLFTag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteLFTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteLFTag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteLFTag.post>[0]
        options?: Parameters<typeof client.DeleteLFTag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteLFTag.post>[0]
            options?: Parameters<typeof client.DeleteLFTag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteLFTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteObjectsOnCancelKey() {
  return ['DeleteObjectsOnCancel', '/DeleteObjectsOnCancel', 'POST'] as const
}

export function usePostDeleteObjectsOnCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteObjectsOnCancel.post>[0]
      options?: Parameters<typeof client.DeleteObjectsOnCancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteObjectsOnCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteObjectsOnCancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteObjectsOnCancel.post>[0]
        options?: Parameters<typeof client.DeleteObjectsOnCancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteObjectsOnCancel.post>[0]
            options?: Parameters<typeof client.DeleteObjectsOnCancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteObjectsOnCancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeregisterResourceKey() {
  return ['DeregisterResource', '/DeregisterResource', 'POST'] as const
}

export function usePostDeregisterResource<
  TError = Exclude<Awaited<ReturnType<typeof client.DeregisterResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeregisterResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeregisterResource.post>[0]
      options?: Parameters<typeof client.DeregisterResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeregisterResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeregisterResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeregisterResource.post>[0]
        options?: Parameters<typeof client.DeregisterResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeregisterResource.post>[0]
            options?: Parameters<typeof client.DeregisterResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeregisterResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeResourceKey() {
  return ['DescribeResource', '/DescribeResource', 'POST'] as const
}

export function usePostDescribeResource<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeResource.post>[0]
      options?: Parameters<typeof client.DescribeResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeResource.post>[0]
        options?: Parameters<typeof client.DescribeResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeResource.post>[0]
            options?: Parameters<typeof client.DescribeResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeTransactionKey() {
  return ['DescribeTransaction', '/DescribeTransaction', 'POST'] as const
}

export function usePostDescribeTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeTransaction.post>[0]
      options?: Parameters<typeof client.DescribeTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeTransaction.post>[0]
        options?: Parameters<typeof client.DescribeTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeTransaction.post>[0]
            options?: Parameters<typeof client.DescribeTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExtendTransactionKey() {
  return ['ExtendTransaction', '/ExtendTransaction', 'POST'] as const
}

export function usePostExtendTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.ExtendTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ExtendTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ExtendTransaction.post>[0]
      options?: Parameters<typeof client.ExtendTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtendTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ExtendTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ExtendTransaction.post>[0]
        options?: Parameters<typeof client.ExtendTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ExtendTransaction.post>[0]
            options?: Parameters<typeof client.ExtendTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ExtendTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDataCellsFilterKey() {
  return ['GetDataCellsFilter', '/GetDataCellsFilter', 'POST'] as const
}

export function usePostGetDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetDataCellsFilter.post>[0]
      options?: Parameters<typeof client.GetDataCellsFilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDataCellsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetDataCellsFilter.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetDataCellsFilter.post>[0]
        options?: Parameters<typeof client.GetDataCellsFilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetDataCellsFilter.post>[0]
            options?: Parameters<typeof client.GetDataCellsFilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetDataCellsFilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDataLakeSettingsKey() {
  return ['GetDataLakeSettings', '/GetDataLakeSettings', 'POST'] as const
}

export function usePostGetDataLakeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetDataLakeSettings.post>[0]
      options?: Parameters<typeof client.GetDataLakeSettings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDataLakeSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetDataLakeSettings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetDataLakeSettings.post>[0]
        options?: Parameters<typeof client.GetDataLakeSettings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetDataLakeSettings.post>[0]
            options?: Parameters<typeof client.GetDataLakeSettings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetDataLakeSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetEffectivePermissionsForPathKey() {
  return ['GetEffectivePermissionsForPath', '/GetEffectivePermissionsForPath', 'POST'] as const
}

export function usePostGetEffectivePermissionsForPath<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetEffectivePermissionsForPath.post>[0]
      options?: Parameters<typeof client.GetEffectivePermissionsForPath.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetEffectivePermissionsForPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetEffectivePermissionsForPath.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetEffectivePermissionsForPath.post>[0]
        options?: Parameters<typeof client.GetEffectivePermissionsForPath.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetEffectivePermissionsForPath.post>[0]
            options?: Parameters<typeof client.GetEffectivePermissionsForPath.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetEffectivePermissionsForPath.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetLFTagKey() {
  return ['GetLFTag', '/GetLFTag', 'POST'] as const
}

export function usePostGetLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLFTag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetLFTag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetLFTag.post>[0]
      options?: Parameters<typeof client.GetLFTag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetLFTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetLFTag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetLFTag.post>[0]
        options?: Parameters<typeof client.GetLFTag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetLFTag.post>[0]
            options?: Parameters<typeof client.GetLFTag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetLFTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetQueryStateKey() {
  return ['GetQueryState', '/GetQueryState', 'POST'] as const
}

export function usePostGetQueryState<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryState.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetQueryState.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetQueryState.post>[0]
      options?: Parameters<typeof client.GetQueryState.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetQueryStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetQueryState.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetQueryState.post>[0]
        options?: Parameters<typeof client.GetQueryState.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetQueryState.post>[0]
            options?: Parameters<typeof client.GetQueryState.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetQueryState.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetQueryStatisticsKey() {
  return ['GetQueryStatistics', '/GetQueryStatistics', 'POST'] as const
}

export function usePostGetQueryStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetQueryStatistics.post>[0]
      options?: Parameters<typeof client.GetQueryStatistics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetQueryStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetQueryStatistics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetQueryStatistics.post>[0]
        options?: Parameters<typeof client.GetQueryStatistics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetQueryStatistics.post>[0]
            options?: Parameters<typeof client.GetQueryStatistics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetQueryStatistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetResourceLFTagsKey() {
  return ['GetResourceLFTags', '/GetResourceLFTags', 'POST'] as const
}

export function usePostGetResourceLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetResourceLFTags.post>[0]
      options?: Parameters<typeof client.GetResourceLFTags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetResourceLFTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetResourceLFTags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetResourceLFTags.post>[0]
        options?: Parameters<typeof client.GetResourceLFTags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetResourceLFTags.post>[0]
            options?: Parameters<typeof client.GetResourceLFTags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetResourceLFTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTableObjectsKey() {
  return ['GetTableObjects', '/GetTableObjects', 'POST'] as const
}

export function usePostGetTableObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.GetTableObjects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetTableObjects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetTableObjects.post>[0]
      options?: Parameters<typeof client.GetTableObjects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTableObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetTableObjects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetTableObjects.post>[0]
        options?: Parameters<typeof client.GetTableObjects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetTableObjects.post>[0]
            options?: Parameters<typeof client.GetTableObjects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetTableObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTemporaryGluePartitionCredentialsKey() {
  return [
    'GetTemporaryGluePartitionCredentials',
    '/GetTemporaryGluePartitionCredentials',
    'POST',
  ] as const
}

export function usePostGetTemporaryGluePartitionCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[0]
      options?: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTemporaryGluePartitionCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetTemporaryGluePartitionCredentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[0]
        options?: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[0]
            options?: Parameters<typeof client.GetTemporaryGluePartitionCredentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetTemporaryGluePartitionCredentials.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTemporaryGlueTableCredentialsKey() {
  return ['GetTemporaryGlueTableCredentials', '/GetTemporaryGlueTableCredentials', 'POST'] as const
}

export function usePostGetTemporaryGlueTableCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[0]
      options?: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTemporaryGlueTableCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetTemporaryGlueTableCredentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[0]
        options?: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[0]
            options?: Parameters<typeof client.GetTemporaryGlueTableCredentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetTemporaryGlueTableCredentials.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetWorkUnitResultsKey() {
  return ['GetWorkUnitResults', '/GetWorkUnitResults', 'POST'] as const
}

export function usePostGetWorkUnitResults<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetWorkUnitResults.post>[0]
      options?: Parameters<typeof client.GetWorkUnitResults.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetWorkUnitResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetWorkUnitResults.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetWorkUnitResults.post>[0]
        options?: Parameters<typeof client.GetWorkUnitResults.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetWorkUnitResults.post>[0]
            options?: Parameters<typeof client.GetWorkUnitResults.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetWorkUnitResults.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetWorkUnitsKey() {
  return ['GetWorkUnits', '/GetWorkUnits', 'POST'] as const
}

export function usePostGetWorkUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.GetWorkUnits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetWorkUnits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetWorkUnits.post>[0]
      options?: Parameters<typeof client.GetWorkUnits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetWorkUnitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetWorkUnits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetWorkUnits.post>[0]
        options?: Parameters<typeof client.GetWorkUnits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetWorkUnits.post>[0]
            options?: Parameters<typeof client.GetWorkUnits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetWorkUnits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrantPermissionsKey() {
  return ['GrantPermissions', '/GrantPermissions', 'POST'] as const
}

export function usePostGrantPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.GrantPermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GrantPermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GrantPermissions.post>[0]
      options?: Parameters<typeof client.GrantPermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrantPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GrantPermissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GrantPermissions.post>[0]
        options?: Parameters<typeof client.GrantPermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GrantPermissions.post>[0]
            options?: Parameters<typeof client.GrantPermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GrantPermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListDataCellsFilterKey() {
  return ['ListDataCellsFilter', '/ListDataCellsFilter', 'POST'] as const
}

export function usePostListDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListDataCellsFilter.post>[0]
      options?: Parameters<typeof client.ListDataCellsFilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListDataCellsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListDataCellsFilter.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListDataCellsFilter.post>[0]
        options?: Parameters<typeof client.ListDataCellsFilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListDataCellsFilter.post>[0]
            options?: Parameters<typeof client.ListDataCellsFilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListDataCellsFilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListLFTagsKey() {
  return ['ListLFTags', '/ListLFTags', 'POST'] as const
}

export function usePostListLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.ListLFTags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListLFTags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListLFTags.post>[0]
      options?: Parameters<typeof client.ListLFTags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListLFTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListLFTags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListLFTags.post>[0]
        options?: Parameters<typeof client.ListLFTags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListLFTags.post>[0]
            options?: Parameters<typeof client.ListLFTags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListLFTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListPermissionsKey() {
  return ['ListPermissions', '/ListPermissions', 'POST'] as const
}

export function usePostListPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListPermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListPermissions.post>[0]
      options?: Parameters<typeof client.ListPermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListPermissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListPermissions.post>[0]
        options?: Parameters<typeof client.ListPermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListPermissions.post>[0]
            options?: Parameters<typeof client.ListPermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListPermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListResourcesKey() {
  return ['ListResources', '/ListResources', 'POST'] as const
}

export function usePostListResources<
  TError = Exclude<Awaited<ReturnType<typeof client.ListResources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListResources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListResources.post>[0]
      options?: Parameters<typeof client.ListResources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListResources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListResources.post>[0]
        options?: Parameters<typeof client.ListResources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListResources.post>[0]
            options?: Parameters<typeof client.ListResources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListResources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTableStorageOptimizersKey() {
  return ['ListTableStorageOptimizers', '/ListTableStorageOptimizers', 'POST'] as const
}

export function usePostListTableStorageOptimizers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTableStorageOptimizers.post>[0]
      options?: Parameters<typeof client.ListTableStorageOptimizers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTableStorageOptimizersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListTableStorageOptimizers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTableStorageOptimizers.post>[0]
        options?: Parameters<typeof client.ListTableStorageOptimizers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTableStorageOptimizers.post>[0]
            options?: Parameters<typeof client.ListTableStorageOptimizers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTableStorageOptimizers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTransactionsKey() {
  return ['ListTransactions', '/ListTransactions', 'POST'] as const
}

export function usePostListTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTransactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTransactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTransactions.post>[0]
      options?: Parameters<typeof client.ListTransactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTransactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTransactions.post>[0]
        options?: Parameters<typeof client.ListTransactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTransactions.post>[0]
            options?: Parameters<typeof client.ListTransactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTransactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutDataLakeSettingsKey() {
  return ['PutDataLakeSettings', '/PutDataLakeSettings', 'POST'] as const
}

export function usePostPutDataLakeSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutDataLakeSettings.post>[0]
      options?: Parameters<typeof client.PutDataLakeSettings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutDataLakeSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutDataLakeSettings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutDataLakeSettings.post>[0]
        options?: Parameters<typeof client.PutDataLakeSettings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutDataLakeSettings.post>[0]
            options?: Parameters<typeof client.PutDataLakeSettings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutDataLakeSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisterResourceKey() {
  return ['RegisterResource', '/RegisterResource', 'POST'] as const
}

export function usePostRegisterResource<
  TError = Exclude<Awaited<ReturnType<typeof client.RegisterResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RegisterResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RegisterResource.post>[0]
      options?: Parameters<typeof client.RegisterResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisterResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RegisterResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RegisterResource.post>[0]
        options?: Parameters<typeof client.RegisterResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RegisterResource.post>[0]
            options?: Parameters<typeof client.RegisterResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RegisterResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemoveLFTagsFromResourceKey() {
  return ['RemoveLFTagsFromResource', '/RemoveLFTagsFromResource', 'POST'] as const
}

export function usePostRemoveLFTagsFromResource<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RemoveLFTagsFromResource.post>[0]
      options?: Parameters<typeof client.RemoveLFTagsFromResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemoveLFTagsFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.RemoveLFTagsFromResource.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RemoveLFTagsFromResource.post>[0]
        options?: Parameters<typeof client.RemoveLFTagsFromResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RemoveLFTagsFromResource.post>[0]
            options?: Parameters<typeof client.RemoveLFTagsFromResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RemoveLFTagsFromResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevokePermissionsKey() {
  return ['RevokePermissions', '/RevokePermissions', 'POST'] as const
}

export function usePostRevokePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.RevokePermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RevokePermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RevokePermissions.post>[0]
      options?: Parameters<typeof client.RevokePermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevokePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RevokePermissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RevokePermissions.post>[0]
        options?: Parameters<typeof client.RevokePermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RevokePermissions.post>[0]
            options?: Parameters<typeof client.RevokePermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RevokePermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchDatabasesByLFTagsKey() {
  return ['SearchDatabasesByLFTags', '/SearchDatabasesByLFTags', 'POST'] as const
}

export function usePostSearchDatabasesByLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SearchDatabasesByLFTags.post>[0]
      options?: Parameters<typeof client.SearchDatabasesByLFTags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchDatabasesByLFTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SearchDatabasesByLFTags.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SearchDatabasesByLFTags.post>[0]
        options?: Parameters<typeof client.SearchDatabasesByLFTags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SearchDatabasesByLFTags.post>[0]
            options?: Parameters<typeof client.SearchDatabasesByLFTags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SearchDatabasesByLFTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchTablesByLFTagsKey() {
  return ['SearchTablesByLFTags', '/SearchTablesByLFTags', 'POST'] as const
}

export function usePostSearchTablesByLFTags<
  TError = Exclude<Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SearchTablesByLFTags.post>[0]
      options?: Parameters<typeof client.SearchTablesByLFTags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchTablesByLFTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SearchTablesByLFTags.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SearchTablesByLFTags.post>[0]
        options?: Parameters<typeof client.SearchTablesByLFTags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SearchTablesByLFTags.post>[0]
            options?: Parameters<typeof client.SearchTablesByLFTags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SearchTablesByLFTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartQueryPlanningKey() {
  return ['StartQueryPlanning', '/StartQueryPlanning', 'POST'] as const
}

export function usePostStartQueryPlanning<
  TError = Exclude<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartQueryPlanning.post>[0]
      options?: Parameters<typeof client.StartQueryPlanning.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartQueryPlanningKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartQueryPlanning.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartQueryPlanning.post>[0]
        options?: Parameters<typeof client.StartQueryPlanning.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartQueryPlanning.post>[0]
            options?: Parameters<typeof client.StartQueryPlanning.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartQueryPlanning.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartTransactionKey() {
  return ['StartTransaction', '/StartTransaction', 'POST'] as const
}

export function usePostStartTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartTransaction.post>[0]
      options?: Parameters<typeof client.StartTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartTransaction.post>[0]
        options?: Parameters<typeof client.StartTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartTransaction.post>[0]
            options?: Parameters<typeof client.StartTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateDataCellsFilterKey() {
  return ['UpdateDataCellsFilter', '/UpdateDataCellsFilter', 'POST'] as const
}

export function usePostUpdateDataCellsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateDataCellsFilter.post>[0]
      options?: Parameters<typeof client.UpdateDataCellsFilter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateDataCellsFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateDataCellsFilter.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateDataCellsFilter.post>[0]
        options?: Parameters<typeof client.UpdateDataCellsFilter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateDataCellsFilter.post>[0]
            options?: Parameters<typeof client.UpdateDataCellsFilter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateDataCellsFilter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateLFTagKey() {
  return ['UpdateLFTag', '/UpdateLFTag', 'POST'] as const
}

export function usePostUpdateLFTag<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateLFTag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateLFTag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateLFTag.post>[0]
      options?: Parameters<typeof client.UpdateLFTag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateLFTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateLFTag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateLFTag.post>[0]
        options?: Parameters<typeof client.UpdateLFTag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateLFTag.post>[0]
            options?: Parameters<typeof client.UpdateLFTag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateLFTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateResourceKey() {
  return ['UpdateResource', '/UpdateResource', 'POST'] as const
}

export function usePostUpdateResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateResource.post>[0]
      options?: Parameters<typeof client.UpdateResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateResource.post>[0]
        options?: Parameters<typeof client.UpdateResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateResource.post>[0]
            options?: Parameters<typeof client.UpdateResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateTableObjectsKey() {
  return ['UpdateTableObjects', '/UpdateTableObjects', 'POST'] as const
}

export function usePostUpdateTableObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateTableObjects.post>[0]
      options?: Parameters<typeof client.UpdateTableObjects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateTableObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateTableObjects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateTableObjects.post>[0]
        options?: Parameters<typeof client.UpdateTableObjects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateTableObjects.post>[0]
            options?: Parameters<typeof client.UpdateTableObjects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateTableObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateTableStorageOptimizerKey() {
  return ['UpdateTableStorageOptimizer', '/UpdateTableStorageOptimizer', 'POST'] as const
}

export function usePostUpdateTableStorageOptimizer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateTableStorageOptimizer.post>[0]
      options?: Parameters<typeof client.UpdateTableStorageOptimizer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateTableStorageOptimizerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateTableStorageOptimizer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateTableStorageOptimizer.post>[0]
        options?: Parameters<typeof client.UpdateTableStorageOptimizer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateTableStorageOptimizer.post>[0]
            options?: Parameters<typeof client.UpdateTableStorageOptimizer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateTableStorageOptimizer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
