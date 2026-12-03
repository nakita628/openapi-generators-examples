import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostBatchExecuteKey() {
  return ['BatchExecute', '/BatchExecute', 'POST'] as const
}

export function usePostBatchExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchExecute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchExecute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchExecute.post>[0]
      options?: Parameters<typeof client.BatchExecute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchExecute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchExecute.post>[0]
        options?: Parameters<typeof client.BatchExecute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchExecute.post>[0]
            options?: Parameters<typeof client.BatchExecute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchExecute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBeginTransactionKey() {
  return ['BeginTransaction', '/BeginTransaction', 'POST'] as const
}

export function usePostBeginTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.BeginTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BeginTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BeginTransaction.post>[0]
      options?: Parameters<typeof client.BeginTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBeginTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BeginTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BeginTransaction.post>[0]
        options?: Parameters<typeof client.BeginTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BeginTransaction.post>[0]
            options?: Parameters<typeof client.BeginTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BeginTransaction.post(arg.body, arg.options)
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

export function getPostExecuteSqlKey() {
  return ['ExecuteSql', '/ExecuteSql', 'POST'] as const
}

export function usePostExecuteSql<
  TError = Exclude<Awaited<ReturnType<typeof client.ExecuteSql.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ExecuteSql.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ExecuteSql.post>[0]
      options?: Parameters<typeof client.ExecuteSql.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExecuteSqlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ExecuteSql.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ExecuteSql.post>[0]
        options?: Parameters<typeof client.ExecuteSql.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ExecuteSql.post>[0]
            options?: Parameters<typeof client.ExecuteSql.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ExecuteSql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExecuteKey() {
  return ['Execute', '/Execute', 'POST'] as const
}

export function usePostExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.Execute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Execute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Execute.post>[0]
      options?: Parameters<typeof client.Execute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Execute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Execute.post>[0]
        options?: Parameters<typeof client.Execute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Execute.post>[0]
            options?: Parameters<typeof client.Execute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRollbackTransactionKey() {
  return ['RollbackTransaction', '/RollbackTransaction', 'POST'] as const
}

export function usePostRollbackTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.RollbackTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RollbackTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RollbackTransaction.post>[0]
      options?: Parameters<typeof client.RollbackTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRollbackTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RollbackTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RollbackTransaction.post>[0]
        options?: Parameters<typeof client.RollbackTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RollbackTransaction.post>[0]
            options?: Parameters<typeof client.RollbackTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RollbackTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
