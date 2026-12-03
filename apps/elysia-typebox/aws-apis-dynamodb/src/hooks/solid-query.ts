import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetDynamoDB20120810BatchExecuteStatementMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
    '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810BatchExecuteStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810BatchExecuteStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810BatchExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810BatchExecuteStatementMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810BatchGetItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
    '/#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810BatchGetItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810BatchGetItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.BatchGetItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810BatchGetItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchGetItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810BatchGetItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810BatchWriteItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
    '/#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810BatchWriteItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810BatchWriteItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810BatchWriteItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.BatchWriteItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810BatchWriteItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810CreateBackupMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateBackup',
    '/#X-Amz-Target=DynamoDB_20120810.CreateBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810CreateBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810CreateBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.CreateBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810CreateBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810CreateBackupMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810CreateGlobalTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810CreateGlobalTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810CreateGlobalTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810CreateGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810CreateGlobalTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810CreateTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.CreateTable',
    '/#X-Amz-Target=DynamoDB_20120810.CreateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810CreateTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810CreateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.CreateTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810CreateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.CreateTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810CreateTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DeleteBackupMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DeleteBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DeleteBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DeleteBackupMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DeleteItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteItem',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DeleteItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DeleteItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DeleteItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DeleteItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DeleteTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DeleteTable',
    '/#X-Amz-Target=DynamoDB_20120810.DeleteTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DeleteTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DeleteTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DeleteTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DeleteTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DeleteTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DeleteTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeBackupMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeBackupMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeContinuousBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DescribeContinuousBackupsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DescribeContributorInsightsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeEndpointsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeEndpointsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeExportMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeExport',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeExport'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeExport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeExport']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeExportMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeGlobalTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeGlobalTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeImportMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeImport',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeImport'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeImport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeImport']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeImportMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeLimitsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeLimits'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeLimits']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeLimitsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTable',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.DescribeTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DescribeTimeToLive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810DescribeTimeToLiveMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ExecuteStatementMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
    '/#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ExecuteStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ExecuteStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ExecuteStatementMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ExecuteTransactionMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
    '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ExecuteTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ExecuteTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ExecuteTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ExecuteTransactionMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
    '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ExportTableToPointInTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810ExportTableToPointInTimeMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810GetItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.GetItem',
    '/#X-Amz-Target=DynamoDB_20120810.GetItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810GetItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810GetItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.GetItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810GetItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.GetItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810GetItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ImportTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ImportTable',
    '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ImportTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ImportTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ImportTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ImportTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ImportTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ImportTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListBackupsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListBackups',
    '/#X-Amz-Target=DynamoDB_20120810.ListBackups',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListBackups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListBackups']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListBackupsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListContributorInsightsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListContributorInsightsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListContributorInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.ListContributorInsights'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListContributorInsights']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810ListContributorInsightsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListExportsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListExports',
    '/#X-Amz-Target=DynamoDB_20120810.ListExports',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListExportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListExports'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListExports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListExports']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListExportsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListGlobalTablesMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
    '/#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListGlobalTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListGlobalTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListGlobalTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListGlobalTables']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListGlobalTablesMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListImportsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListImports',
    '/#X-Amz-Target=DynamoDB_20120810.ListImports',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListImportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListImports'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListImports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListImports']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListImportsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListTablesMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListTables',
    '/#X-Amz-Target=DynamoDB_20120810.ListTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.ListTables'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTables']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListTablesMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ListTagsOfResourceMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
    '/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ListTagsOfResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ListTagsOfResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810ListTagsOfResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ListTagsOfResourceMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810PutItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.PutItem',
    '/#X-Amz-Target=DynamoDB_20120810.PutItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810PutItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810PutItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.PutItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810PutItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.PutItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810PutItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810QueryMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.Query',
    '/#X-Amz-Target=DynamoDB_20120810.Query',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810QueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810QueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.Query'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810Query<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Query']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810QueryMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
    '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810RestoreTableFromBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810RestoreTableFromBackupMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
    '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810RestoreTableToPointInTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810RestoreTableToPointInTimeMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810ScanMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.Scan',
    '/#X-Amz-Target=DynamoDB_20120810.Scan',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810ScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810ScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.Scan'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810Scan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.Scan']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810ScanMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810TagResourceMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TagResource',
    '/#X-Amz-Target=DynamoDB_20120810.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810TagResourceMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810TransactGetItemsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
    '/#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810TransactGetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810TransactGetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.TransactGetItems'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810TransactGetItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactGetItems']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810TransactGetItemsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810TransactWriteItemsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
    '/#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810TransactWriteItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810TransactWriteItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.TransactWriteItems'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810TransactWriteItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.TransactWriteItems']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810TransactWriteItemsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UntagResource',
    '/#X-Amz-Target=DynamoDB_20120810.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810UntagResourceMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateContinuousBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810UpdateContinuousBackupsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateContributorInsights<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810UpdateContributorInsightsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateGlobalTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateGlobalTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810UpdateGlobalTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateItemMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateItem',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UpdateItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateItem']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810UpdateItemMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateTableMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTable',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UpdateTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTable']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810UpdateTableMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
      >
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling']['post']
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
    const mutationDefaults =
      getPostXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingMutationOptions<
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

export function getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveMutationKey() {
  return [
    '#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
    '/#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDB20120810UpdateTimeToLive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDB20120810UpdateTimeToLiveMutationOptions<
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
