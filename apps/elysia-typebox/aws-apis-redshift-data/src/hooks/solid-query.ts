import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetRedshiftDataBatchExecuteStatementMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.BatchExecuteStatement',
    '/#X-Amz-Target=RedshiftData.BatchExecuteStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataBatchExecuteStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataBatchExecuteStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.BatchExecuteStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataBatchExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']>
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
                (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.BatchExecuteStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataBatchExecuteStatementMutationOptions<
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

export function getPostXAmzTargetRedshiftDataCancelStatementMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.CancelStatement',
    '/#X-Amz-Target=RedshiftData.CancelStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataCancelStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataCancelStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.CancelStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataCancelStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.CancelStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataCancelStatementMutationOptions<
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

export function getPostXAmzTargetRedshiftDataDescribeStatementMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.DescribeStatement',
    '/#X-Amz-Target=RedshiftData.DescribeStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataDescribeStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataDescribeStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.DescribeStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataDescribeStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataDescribeStatementMutationOptions<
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

export function getPostXAmzTargetRedshiftDataDescribeTableMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.DescribeTable',
    '/#X-Amz-Target=RedshiftData.DescribeTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataDescribeTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataDescribeTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.DescribeTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataDescribeTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.DescribeTable']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataDescribeTableMutationOptions<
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

export function getPostXAmzTargetRedshiftDataExecuteStatementMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.ExecuteStatement',
    '/#X-Amz-Target=RedshiftData.ExecuteStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataExecuteStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataExecuteStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.ExecuteStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataExecuteStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ExecuteStatement']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataExecuteStatementMutationOptions<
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

export function getPostXAmzTargetRedshiftDataGetStatementResultMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.GetStatementResult',
    '/#X-Amz-Target=RedshiftData.GetStatementResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataGetStatementResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataGetStatementResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.GetStatementResult'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataGetStatementResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.GetStatementResult']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataGetStatementResultMutationOptions<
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

export function getPostXAmzTargetRedshiftDataListDatabasesMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListDatabases',
    '/#X-Amz-Target=RedshiftData.ListDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataListDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataListDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.ListDatabases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListDatabases']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataListDatabasesMutationOptions<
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

export function getPostXAmzTargetRedshiftDataListSchemasMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListSchemas',
    '/#X-Amz-Target=RedshiftData.ListSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataListSchemasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataListSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.ListSchemas'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataListSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListSchemas']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataListSchemasMutationOptions<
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

export function getPostXAmzTargetRedshiftDataListStatementsMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListStatements',
    '/#X-Amz-Target=RedshiftData.ListStatements',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataListStatementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataListStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.ListStatements'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataListStatements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RedshiftData.ListStatements']['post']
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataListStatementsMutationOptions<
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

export function getPostXAmzTargetRedshiftDataListTablesMutationKey() {
  return [
    '#X-Amz-Target=RedshiftData.ListTables',
    '/#X-Amz-Target=RedshiftData.ListTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetRedshiftDataListTablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRedshiftDataListTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=RedshiftData.ListTables'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRedshiftDataListTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=RedshiftData.ListTables']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetRedshiftDataListTablesMutationOptions<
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
