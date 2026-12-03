import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getImproveKey() {
  return ['improve'] as const
}

export function getRemovebgKey() {
  return ['removebg'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostImproveMutationKey() {
  return ['improve', '/improve', 'POST'] as const
}

export function getPostImproveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.improve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.improve.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.improve.post>[0]
      options?: Parameters<typeof client.improve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.improve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImprove<
  TError = Exclude<Awaited<ReturnType<typeof client.improve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.improve.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.improve.post>[0]
            options?: Parameters<typeof client.improve.post>[1]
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
    const mutationDefaults = getPostImproveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRemovebgMutationKey() {
  return ['removebg', '/removebg', 'POST'] as const
}

export function getPostRemovebgMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.removebg.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.removebg.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.removebg.post>[0]
      options?: Parameters<typeof client.removebg.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemovebgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.removebg.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemovebg<
  TError = Exclude<Awaited<ReturnType<typeof client.removebg.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.removebg.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.removebg.post>[0]
            options?: Parameters<typeof client.removebg.post>[1]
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
    const mutationDefaults = getPostRemovebgMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
