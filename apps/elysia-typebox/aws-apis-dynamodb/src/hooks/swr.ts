import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetDynamoDB20120810BatchExecuteStatementKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement'] as const
}

export function getXAmzTargetDynamoDB20120810BatchGetItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.BatchGetItem'] as const
}

export function getXAmzTargetDynamoDB20120810BatchWriteItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem'] as const
}

export function getXAmzTargetDynamoDB20120810CreateBackupKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.CreateBackup'] as const
}

export function getXAmzTargetDynamoDB20120810CreateGlobalTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable'] as const
}

export function getXAmzTargetDynamoDB20120810CreateTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.CreateTable'] as const
}

export function getXAmzTargetDynamoDB20120810DeleteBackupKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DeleteBackup'] as const
}

export function getXAmzTargetDynamoDB20120810DeleteItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DeleteItem'] as const
}

export function getXAmzTargetDynamoDB20120810DeleteTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DeleteTable'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeBackupKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeBackup'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeContinuousBackupsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeContributorInsightsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeEndpointsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeExportKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeExport'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeGlobalTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeImportKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeImport'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeLimitsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeLimits'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeTable'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling'] as const
}

export function getXAmzTargetDynamoDB20120810DescribeTimeToLiveKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive'] as const
}

export function getXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination'] as const
}

export function getXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination'] as const
}

export function getXAmzTargetDynamoDB20120810ExecuteStatementKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement'] as const
}

export function getXAmzTargetDynamoDB20120810ExecuteTransactionKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction'] as const
}

export function getXAmzTargetDynamoDB20120810ExportTableToPointInTimeKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime'] as const
}

export function getXAmzTargetDynamoDB20120810GetItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.GetItem'] as const
}

export function getXAmzTargetDynamoDB20120810ImportTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ImportTable'] as const
}

export function getXAmzTargetDynamoDB20120810ListBackupsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListBackups'] as const
}

export function getXAmzTargetDynamoDB20120810ListContributorInsightsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights'] as const
}

export function getXAmzTargetDynamoDB20120810ListExportsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListExports'] as const
}

export function getXAmzTargetDynamoDB20120810ListGlobalTablesKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables'] as const
}

export function getXAmzTargetDynamoDB20120810ListImportsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListImports'] as const
}

export function getXAmzTargetDynamoDB20120810ListTablesKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListTables'] as const
}

export function getXAmzTargetDynamoDB20120810ListTagsOfResourceKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource'] as const
}

export function getXAmzTargetDynamoDB20120810PutItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.PutItem'] as const
}

export function getXAmzTargetDynamoDB20120810QueryKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.Query'] as const
}

export function getXAmzTargetDynamoDB20120810RestoreTableFromBackupKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup'] as const
}

export function getXAmzTargetDynamoDB20120810RestoreTableToPointInTimeKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime'] as const
}

export function getXAmzTargetDynamoDB20120810ScanKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.Scan'] as const
}

export function getXAmzTargetDynamoDB20120810TagResourceKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.TagResource'] as const
}

export function getXAmzTargetDynamoDB20120810TransactGetItemsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.TransactGetItems'] as const
}

export function getXAmzTargetDynamoDB20120810TransactWriteItemsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems'] as const
}

export function getXAmzTargetDynamoDB20120810UntagResourceKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UntagResource'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateContinuousBackupsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateContributorInsightsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateGlobalTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateItemKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateItem'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateTableKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateTable'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling'] as const
}

export function getXAmzTargetDynamoDB20120810UpdateTimeToLiveKey() {
  return ['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive'] as const
}

export function getPostXAmzTargetDynamoDB20120810BatchExecuteStatementKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
    '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810BatchExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810BatchExecuteStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810BatchGetItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
    '/#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810BatchGetItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810BatchGetItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.BatchGetItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810BatchWriteItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
    '/#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810BatchWriteItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810BatchWriteItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810CreateBackupKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateBackup',
    '/#X-Amz-Target=DynamoDB_20120810.CreateBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810CreateBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810CreateBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.CreateBackup'].post(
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

export function getPostXAmzTargetDynamoDB20120810CreateGlobalTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810CreateGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810CreateGlobalTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810CreateTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateTable',
    '/#X-Amz-Target=DynamoDB_20120810.CreateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810CreateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810CreateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.CreateTable'].post(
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

export function getPostXAmzTargetDynamoDB20120810DeleteBackupKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DeleteBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteBackup'].post(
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

export function getPostXAmzTargetDynamoDB20120810DeleteItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteItem',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DeleteItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DeleteItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810DeleteTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteTable',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DeleteTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DeleteTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteTable'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeBackupKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeBackup'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeContinuousBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeEndpointsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeExportKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeExport',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeExport'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeGlobalTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeGlobalTableSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeImportKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeImport',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeImport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeImport'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeLimitsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeLimits'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTable',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeTable'].post(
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

export function getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DescribeTimeToLive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ExecuteStatementKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
    '/#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ExecuteStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ExecuteStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ExecuteTransactionKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
    '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ExecuteTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ExecuteTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
    '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ExportTableToPointInTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810GetItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.GetItem',
    '/#X-Amz-Target=DynamoDB_20120810.GetItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810GetItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810GetItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.GetItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810ImportTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ImportTable',
    '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ImportTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ImportTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ImportTable'].post(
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

export function getPostXAmzTargetDynamoDB20120810ListBackupsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListBackups',
    '/#X-Amz-Target=DynamoDB_20120810.ListBackups',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListBackups'].post(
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

export function getPostXAmzTargetDynamoDB20120810ListContributorInsightsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListContributorInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ListContributorInsights'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ListExportsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListExports',
    '/#X-Amz-Target=DynamoDB_20120810.ListExports',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListExports'].post(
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

export function getPostXAmzTargetDynamoDB20120810ListGlobalTablesKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
    '/#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListGlobalTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListGlobalTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ListGlobalTables'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ListImportsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListImports',
    '/#X-Amz-Target=DynamoDB_20120810.ListImports',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListImports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListImports'].post(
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

export function getPostXAmzTargetDynamoDB20120810ListTablesKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListTables',
    '/#X-Amz-Target=DynamoDB_20120810.ListTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListTables'].post(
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

export function getPostXAmzTargetDynamoDB20120810ListTagsOfResourceKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
    '/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810ListTagsOfResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ListTagsOfResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810PutItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.PutItem',
    '/#X-Amz-Target=DynamoDB_20120810.PutItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810PutItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810PutItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.PutItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810QueryKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.Query',
    '/#X-Amz-Target=DynamoDB_20120810.Query',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810Query<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810QueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.Query'].post(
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

export function getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
    '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810RestoreTableFromBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
    '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810RestoreTableToPointInTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810ScanKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.Scan',
    '/#X-Amz-Target=DynamoDB_20120810.Scan',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810Scan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810ScanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.Scan'].post(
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

export function getPostXAmzTargetDynamoDB20120810TagResourceKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TagResource',
    '/#X-Amz-Target=DynamoDB_20120810.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.TagResource'].post(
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

export function getPostXAmzTargetDynamoDB20120810TransactGetItemsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
    '/#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810TransactGetItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810TransactGetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.TransactGetItems'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810TransactWriteItemsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
    '/#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810TransactWriteItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810TransactWriteItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.TransactWriteItems'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UntagResourceKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UntagResource',
    '/#X-Amz-Target=DynamoDB_20120810.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UntagResource'].post(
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

export function getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateContinuousBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateGlobalTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateGlobalTableSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UpdateItemKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateItem',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UpdateItem'].post(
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

export function getPostXAmzTargetDynamoDB20120810UpdateTableKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTable',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UpdateTable'].post(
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

export function getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDB20120810UpdateTimeToLive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
