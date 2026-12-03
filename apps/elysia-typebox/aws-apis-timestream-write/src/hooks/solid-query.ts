import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetTimestream20181101CreateBatchLoadTaskKey() {
  return ['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask'] as const
}

export function getXAmzTargetTimestream20181101CreateDatabaseKey() {
  return ['#X-Amz-Target=Timestream_20181101.CreateDatabase'] as const
}

export function getXAmzTargetTimestream20181101CreateTableKey() {
  return ['#X-Amz-Target=Timestream_20181101.CreateTable'] as const
}

export function getXAmzTargetTimestream20181101DeleteDatabaseKey() {
  return ['#X-Amz-Target=Timestream_20181101.DeleteDatabase'] as const
}

export function getXAmzTargetTimestream20181101DeleteTableKey() {
  return ['#X-Amz-Target=Timestream_20181101.DeleteTable'] as const
}

export function getXAmzTargetTimestream20181101DescribeBatchLoadTaskKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask'] as const
}

export function getXAmzTargetTimestream20181101DescribeDatabaseKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeDatabase'] as const
}

export function getXAmzTargetTimestream20181101DescribeEndpointsKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeEndpoints'] as const
}

export function getXAmzTargetTimestream20181101DescribeTableKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeTable'] as const
}

export function getXAmzTargetTimestream20181101ListBatchLoadTasksKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks'] as const
}

export function getXAmzTargetTimestream20181101ListDatabasesKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListDatabases'] as const
}

export function getXAmzTargetTimestream20181101ListTablesKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListTables'] as const
}

export function getXAmzTargetTimestream20181101ListTagsForResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListTagsForResource'] as const
}

export function getXAmzTargetTimestream20181101ResumeBatchLoadTaskKey() {
  return ['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask'] as const
}

export function getXAmzTargetTimestream20181101TagResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.TagResource'] as const
}

export function getXAmzTargetTimestream20181101UntagResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.UntagResource'] as const
}

export function getXAmzTargetTimestream20181101UpdateDatabaseKey() {
  return ['#X-Amz-Target=Timestream_20181101.UpdateDatabase'] as const
}

export function getXAmzTargetTimestream20181101UpdateTableKey() {
  return ['#X-Amz-Target=Timestream_20181101.UpdateTable'] as const
}

export function getXAmzTargetTimestream20181101WriteRecordsKey() {
  return ['#X-Amz-Target=Timestream_20181101.WriteRecords'] as const
}

export function getPostXAmzTargetTimestream20181101CreateBatchLoadTaskMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101CreateBatchLoadTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101CreateBatchLoadTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101CreateBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101CreateBatchLoadTaskMutationOptions<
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

export function getPostXAmzTargetTimestream20181101CreateDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateDatabase',
    '/#X-Amz-Target=Timestream_20181101.CreateDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101CreateDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101CreateDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.CreateDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101CreateDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101CreateDatabaseMutationOptions<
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

export function getPostXAmzTargetTimestream20181101CreateTableMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateTable',
    '/#X-Amz-Target=Timestream_20181101.CreateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101CreateTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101CreateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.CreateTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101CreateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101CreateTableMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DeleteDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteDatabase',
    '/#X-Amz-Target=Timestream_20181101.DeleteDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DeleteDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DeleteDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.DeleteDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DeleteDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DeleteDatabaseMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DeleteTableMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteTable',
    '/#X-Amz-Target=Timestream_20181101.DeleteTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DeleteTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DeleteTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.DeleteTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DeleteTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DeleteTableMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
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
      getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeDatabase',
    '/#X-Amz-Target=Timestream_20181101.DescribeDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DescribeDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DescribeDatabaseMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeEndpointsMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DescribeEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DescribeEndpointsMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeTableMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeTable',
    '/#X-Amz-Target=Timestream_20181101.DescribeTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.DescribeTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DescribeTableMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListBatchLoadTasksMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
    '/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListBatchLoadTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListBatchLoadTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListBatchLoadTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListBatchLoadTasksMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListDatabasesMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListDatabases',
    '/#X-Amz-Target=Timestream_20181101.ListDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.ListDatabases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListDatabasesMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListTablesMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTables',
    '/#X-Amz-Target=Timestream_20181101.ListTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.ListTables'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListTablesMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ResumeBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskMutationOptions<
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

export function getPostXAmzTargetTimestream20181101TagResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.TagResource',
    '/#X-Amz-Target=Timestream_20181101.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101TagResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UntagResource',
    '/#X-Amz-Target=Timestream_20181101.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101UntagResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101UpdateDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateDatabase',
    '/#X-Amz-Target=Timestream_20181101.UpdateDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101UpdateDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101UpdateDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.UpdateDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101UpdateDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101UpdateDatabaseMutationOptions<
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

export function getPostXAmzTargetTimestream20181101UpdateTableMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateTable',
    '/#X-Amz-Target=Timestream_20181101.UpdateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101UpdateTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101UpdateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.UpdateTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101UpdateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101UpdateTableMutationOptions<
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

export function getPostXAmzTargetTimestream20181101WriteRecordsMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.WriteRecords',
    '/#X-Amz-Target=Timestream_20181101.WriteRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101WriteRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101WriteRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.WriteRecords'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101WriteRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101WriteRecordsMutationOptions<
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
