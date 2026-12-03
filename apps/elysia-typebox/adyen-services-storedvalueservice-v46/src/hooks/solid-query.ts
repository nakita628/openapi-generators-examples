import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostChangeStatusMutationKey() {
  return ['changeStatus', '/changeStatus', 'POST'] as const
}

export function getPostChangeStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changeStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changeStatus.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.changeStatus.post>[0]
      options?: Parameters<typeof client.changeStatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeStatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChangeStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.changeStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changeStatus.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.changeStatus.post>[0]
            options?: Parameters<typeof client.changeStatus.post>[1]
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
    const mutationDefaults = getPostChangeStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCheckBalanceMutationKey() {
  return ['checkBalance', '/checkBalance', 'POST'] as const
}

export function getPostCheckBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkBalance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checkBalance.post>[0]
      options?: Parameters<typeof client.checkBalance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkBalance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.checkBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkBalance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checkBalance.post>[0]
            options?: Parameters<typeof client.checkBalance.post>[1]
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
    const mutationDefaults = getPostCheckBalanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIssueMutationKey() {
  return ['issue', '/issue', 'POST'] as const
}

export function getPostIssueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.issue.post>[0]
      options?: Parameters<typeof client.issue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.issue.post>[0]
            options?: Parameters<typeof client.issue.post>[1]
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
    const mutationDefaults = getPostIssueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLoadMutationKey() {
  return ['load', '/load', 'POST'] as const
}

export function getPostLoadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.load.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.load.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.load.post>[0]
      options?: Parameters<typeof client.load.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.load.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLoad<
  TError = Exclude<Awaited<ReturnType<typeof client.load.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.load.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.load.post>[0]
            options?: Parameters<typeof client.load.post>[1]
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
    const mutationDefaults = getPostLoadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMergeBalanceMutationKey() {
  return ['mergeBalance', '/mergeBalance', 'POST'] as const
}

export function getPostMergeBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mergeBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mergeBalance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mergeBalance.post>[0]
      options?: Parameters<typeof client.mergeBalance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMergeBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mergeBalance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMergeBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.mergeBalance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mergeBalance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mergeBalance.post>[0]
            options?: Parameters<typeof client.mergeBalance.post>[1]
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
    const mutationDefaults = getPostMergeBalanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVoidTransactionMutationKey() {
  return ['voidTransaction', '/voidTransaction', 'POST'] as const
}

export function getPostVoidTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voidTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voidTransaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.voidTransaction.post>[0]
      options?: Parameters<typeof client.voidTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoidTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voidTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVoidTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.voidTransaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voidTransaction.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.voidTransaction.post>[0]
            options?: Parameters<typeof client.voidTransaction.post>[1]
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
    const mutationDefaults = getPostVoidTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
