import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetTimestream20181101CreateBatchLoadTaskKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101CreateBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101CreateBatchLoadTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101CreateDatabaseKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateDatabase',
    '/#X-Amz-Target=Timestream_20181101.CreateDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101CreateDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101CreateDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateDatabase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.CreateDatabase'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101CreateTableKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateTable',
    '/#X-Amz-Target=Timestream_20181101.CreateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101CreateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101CreateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.CreateTable'].post(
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

export function getPostXAmzTargetTimestream20181101DeleteDatabaseKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteDatabase',
    '/#X-Amz-Target=Timestream_20181101.DeleteDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DeleteDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DeleteDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteDatabase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DeleteDatabase'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DeleteTableKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteTable',
    '/#X-Amz-Target=Timestream_20181101.DeleteTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DeleteTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DeleteTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.DeleteTable'].post(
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

export function getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeBatchLoadTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DescribeDatabaseKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeDatabase',
    '/#X-Amz-Target=Timestream_20181101.DescribeDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeDatabase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeDatabase'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DescribeEndpointsKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DescribeTableKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeTable',
    '/#X-Amz-Target=Timestream_20181101.DescribeTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ListBatchLoadTasksKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
    '/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListBatchLoadTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListBatchLoadTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ListDatabasesKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListDatabases',
    '/#X-Amz-Target=Timestream_20181101.ListDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListDatabases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ListDatabases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ListTablesKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTables',
    '/#X-Amz-Target=Timestream_20181101.ListTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.ListTables'].post(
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

export function getPostXAmzTargetTimestream20181101ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
    '/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ResumeBatchLoadTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ResumeBatchLoadTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101TagResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.TagResource',
    '/#X-Amz-Target=Timestream_20181101.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.TagResource'].post(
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

export function getPostXAmzTargetTimestream20181101UntagResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UntagResource',
    '/#X-Amz-Target=Timestream_20181101.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101UpdateDatabaseKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateDatabase',
    '/#X-Amz-Target=Timestream_20181101.UpdateDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101UpdateDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101UpdateDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateDatabase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.UpdateDatabase'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101UpdateTableKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateTable',
    '/#X-Amz-Target=Timestream_20181101.UpdateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101UpdateTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101UpdateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.UpdateTable'].post(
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

export function getPostXAmzTargetTimestream20181101WriteRecordsKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.WriteRecords',
    '/#X-Amz-Target=Timestream_20181101.WriteRecords',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101WriteRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101WriteRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.WriteRecords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.WriteRecords'].post(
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
