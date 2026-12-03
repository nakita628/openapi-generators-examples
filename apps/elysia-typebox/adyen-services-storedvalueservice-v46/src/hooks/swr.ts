import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getChangeStatusKey() {
  return ['changeStatus'] as const
}

export function getCheckBalanceKey() {
  return ['checkBalance'] as const
}

export function getIssueKey() {
  return ['issue'] as const
}

export function getLoadKey() {
  return ['load'] as const
}

export function getMergeBalanceKey() {
  return ['mergeBalance'] as const
}

export function getVoidTransactionKey() {
  return ['voidTransaction'] as const
}

export function getPostChangeStatusKey() {
  return ['changeStatus', '/changeStatus', 'POST'] as const
}

export function usePostChangeStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.changeStatus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.changeStatus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.changeStatus.post>[0]
      options?: Parameters<typeof client.changeStatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChangeStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.changeStatus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.changeStatus.post>[0]
        options?: Parameters<typeof client.changeStatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.changeStatus.post>[0]
            options?: Parameters<typeof client.changeStatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.changeStatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCheckBalanceKey() {
  return ['checkBalance', '/checkBalance', 'POST'] as const
}

export function usePostCheckBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.checkBalance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkBalance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.checkBalance.post>[0]
      options?: Parameters<typeof client.checkBalance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkBalance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.checkBalance.post>[0]
        options?: Parameters<typeof client.checkBalance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.checkBalance.post>[0]
            options?: Parameters<typeof client.checkBalance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkBalance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIssueKey() {
  return ['issue', '/issue', 'POST'] as const
}

export function usePostIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.issue.post>[0]
      options?: Parameters<typeof client.issue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIssueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.issue.post>[0]
        options?: Parameters<typeof client.issue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.issue.post>[0]
            options?: Parameters<typeof client.issue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.issue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoadKey() {
  return ['load', '/load', 'POST'] as const
}

export function usePostLoad<
  TError = Exclude<Awaited<ReturnType<typeof client.load.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.load.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.load.post>[0]
      options?: Parameters<typeof client.load.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.load.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.load.post>[0]
        options?: Parameters<typeof client.load.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.load.post>[0]
            options?: Parameters<typeof client.load.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.load.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMergeBalanceKey() {
  return ['mergeBalance', '/mergeBalance', 'POST'] as const
}

export function usePostMergeBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.mergeBalance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mergeBalance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mergeBalance.post>[0]
      options?: Parameters<typeof client.mergeBalance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMergeBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mergeBalance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mergeBalance.post>[0]
        options?: Parameters<typeof client.mergeBalance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mergeBalance.post>[0]
            options?: Parameters<typeof client.mergeBalance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mergeBalance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVoidTransactionKey() {
  return ['voidTransaction', '/voidTransaction', 'POST'] as const
}

export function usePostVoidTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.voidTransaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voidTransaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.voidTransaction.post>[0]
      options?: Parameters<typeof client.voidTransaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoidTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voidTransaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.voidTransaction.post>[0]
        options?: Parameters<typeof client.voidTransaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.voidTransaction.post>[0]
            options?: Parameters<typeof client.voidTransaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voidTransaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
