import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetRedshiftDataBatchExecuteStatementKey() {
  return ['#X-Amz-Target=RedshiftData.BatchExecuteStatement'] as const
}

export function getXAmzTargetRedshiftDataCancelStatementKey() {
  return ['#X-Amz-Target=RedshiftData.CancelStatement'] as const
}

export function getXAmzTargetRedshiftDataDescribeStatementKey() {
  return ['#X-Amz-Target=RedshiftData.DescribeStatement'] as const
}

export function getXAmzTargetRedshiftDataDescribeTableKey() {
  return ['#X-Amz-Target=RedshiftData.DescribeTable'] as const
}

export function getXAmzTargetRedshiftDataExecuteStatementKey() {
  return ['#X-Amz-Target=RedshiftData.ExecuteStatement'] as const
}

export function getXAmzTargetRedshiftDataGetStatementResultKey() {
  return ['#X-Amz-Target=RedshiftData.GetStatementResult'] as const
}

export function getXAmzTargetRedshiftDataListDatabasesKey() {
  return ['#X-Amz-Target=RedshiftData.ListDatabases'] as const
}

export function getXAmzTargetRedshiftDataListSchemasKey() {
  return ['#X-Amz-Target=RedshiftData.ListSchemas'] as const
}

export function getXAmzTargetRedshiftDataListStatementsKey() {
  return ['#X-Amz-Target=RedshiftData.ListStatements'] as const
}

export function getXAmzTargetRedshiftDataListTablesKey() {
  return ['#X-Amz-Target=RedshiftData.ListTables'] as const
}

export function getPostXAmzTargetRedshiftDataBatchExecuteStatementKey() {
  return [
    '#X-Amz-Target=RedshiftData.BatchExecuteStatement',
    '/#X-Amz-Target=RedshiftData.BatchExecuteStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataBatchExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataBatchExecuteStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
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
              (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RedshiftData.BatchExecuteStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRedshiftDataCancelStatementKey() {
  return [
    '#X-Amz-Target=RedshiftData.CancelStatement',
    '/#X-Amz-Target=RedshiftData.CancelStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataCancelStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataCancelStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']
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
              (typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.CancelStatement'].post(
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

export function getPostXAmzTargetRedshiftDataDescribeStatementKey() {
  return [
    '#X-Amz-Target=RedshiftData.DescribeStatement',
    '/#X-Amz-Target=RedshiftData.DescribeStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataDescribeStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataDescribeStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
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
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.DescribeStatement'].post(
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

export function getPostXAmzTargetRedshiftDataDescribeTableKey() {
  return [
    '#X-Amz-Target=RedshiftData.DescribeTable',
    '/#X-Amz-Target=RedshiftData.DescribeTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataDescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataDescribeTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.DescribeTable'].post(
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

export function getPostXAmzTargetRedshiftDataExecuteStatementKey() {
  return [
    '#X-Amz-Target=RedshiftData.ExecuteStatement',
    '/#X-Amz-Target=RedshiftData.ExecuteStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataExecuteStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']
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
              (typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.ExecuteStatement'].post(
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

export function getPostXAmzTargetRedshiftDataGetStatementResultKey() {
  return [
    '#X-Amz-Target=RedshiftData.GetStatementResult',
    '/#X-Amz-Target=RedshiftData.GetStatementResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataGetStatementResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataGetStatementResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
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
              (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.GetStatementResult'].post(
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

export function getPostXAmzTargetRedshiftDataListDatabasesKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListDatabases',
    '/#X-Amz-Target=RedshiftData.ListDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataListDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.ListDatabases'].post(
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

export function getPostXAmzTargetRedshiftDataListSchemasKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListSchemas',
    '/#X-Amz-Target=RedshiftData.ListSchemas',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataListSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataListSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.ListSchemas'].post(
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

export function getPostXAmzTargetRedshiftDataListStatementsKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListStatements',
    '/#X-Amz-Target=RedshiftData.ListStatements',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataListStatements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataListStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[1]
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
              (typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.ListStatements'].post(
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

export function getPostXAmzTargetRedshiftDataListTablesKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListTables',
    '/#X-Amz-Target=RedshiftData.ListTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetRedshiftDataListTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRedshiftDataListTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RedshiftData.ListTables'].post(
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
