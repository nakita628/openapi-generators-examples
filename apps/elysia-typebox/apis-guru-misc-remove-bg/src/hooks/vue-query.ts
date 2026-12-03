import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostImprove<
  TError = Exclude<Awaited<ReturnType<typeof client.improve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.improve.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.improve.post>[0]
            options?: Parameters<typeof client.improve.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImproveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRemovebg<
  TError = Exclude<Awaited<ReturnType<typeof client.removebg.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.removebg.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.removebg.post>[0]
            options?: Parameters<typeof client.removebg.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemovebgMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
