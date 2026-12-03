import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBatchExecuteKey() {
  return ['BatchExecute'] as const
}

export function getBeginTransactionKey() {
  return ['BeginTransaction'] as const
}

export function getCommitTransactionKey() {
  return ['CommitTransaction'] as const
}

export function getExecuteKey() {
  return ['Execute'] as const
}

export function getExecuteSqlKey() {
  return ['ExecuteSql'] as const
}

export function getRollbackTransactionKey() {
  return ['RollbackTransaction'] as const
}

export function getPostBatchExecuteMutationKey() {
  return ['BatchExecute', '/BatchExecute', 'POST'] as const
}

export function getPostBatchExecuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchExecute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchExecute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchExecute.post>[0]
      options?: Parameters<typeof client.BatchExecute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchExecute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchExecute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchExecute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchExecute.post>[0]
            options?: Parameters<typeof client.BatchExecute.post>[1]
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
    const mutationDefaults = getPostBatchExecuteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBeginTransactionMutationKey() {
  return ['BeginTransaction', '/BeginTransaction', 'POST'] as const
}

export function getPostBeginTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BeginTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BeginTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BeginTransaction.post>[0]
      options?: Parameters<typeof client.BeginTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBeginTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BeginTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBeginTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.BeginTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BeginTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BeginTransaction.post>[0]
            options?: Parameters<typeof client.BeginTransaction.post>[1]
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
    const mutationDefaults = getPostBeginTransactionMutationOptions<TError, TOnMutateResult>()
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

export function getPostExecuteSqlMutationKey() {
  return ['ExecuteSql', '/ExecuteSql', 'POST'] as const
}

export function getPostExecuteSqlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ExecuteSql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ExecuteSql.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ExecuteSql.post>[0]
      options?: Parameters<typeof client.ExecuteSql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExecuteSqlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ExecuteSql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExecuteSql<
  TError = Exclude<Awaited<ReturnType<typeof client.ExecuteSql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ExecuteSql.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ExecuteSql.post>[0]
            options?: Parameters<typeof client.ExecuteSql.post>[1]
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
    const mutationDefaults = getPostExecuteSqlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExecuteMutationKey() {
  return ['Execute', '/Execute', 'POST'] as const
}

export function getPostExecuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Execute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Execute.post>[0]
      options?: Parameters<typeof client.Execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.Execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Execute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Execute.post>[0]
            options?: Parameters<typeof client.Execute.post>[1]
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
    const mutationDefaults = getPostExecuteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRollbackTransactionMutationKey() {
  return ['RollbackTransaction', '/RollbackTransaction', 'POST'] as const
}

export function getPostRollbackTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RollbackTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RollbackTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RollbackTransaction.post>[0]
      options?: Parameters<typeof client.RollbackTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRollbackTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RollbackTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRollbackTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.RollbackTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RollbackTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RollbackTransaction.post>[0]
            options?: Parameters<typeof client.RollbackTransaction.post>[1]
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
    const mutationDefaults = getPostRollbackTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
