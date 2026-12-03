import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getBalanceKey() {
  return ['balance'] as const
}

export function getSendKey() {
  return ['send'] as const
}

export function getSendbatchKey() {
  return ['sendbatch'] as const
}

export function getBalanceQueryKey() {
  return ['balance', '/balance'] as const
}

export function getBalanceQueryOptions(options?: Parameters<typeof client.balance.get>[0]) {
  return {
    queryKey: getBalanceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBalance<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          ReturnType<typeof getBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBalanceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balance.get({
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

export function getPostSendMutationKey() {
  return ['send', '/send', 'POST'] as const
}

export function getPostSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.send.post>[0]
      options: Parameters<typeof client.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSend<
  TError = Exclude<Awaited<ReturnType<typeof client.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.send.post>[0]
            options: Parameters<typeof client.send.post>[1]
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
  const mutationDefaults = getPostSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSendbatchMutationKey() {
  return ['sendbatch', '/sendbatch', 'POST'] as const
}

export function getPostSendbatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendbatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendbatch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendbatch.post>[0]
      options: Parameters<typeof client.sendbatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendbatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendbatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendbatch<
  TError = Exclude<Awaited<ReturnType<typeof client.sendbatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendbatch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendbatch.post>[0]
            options: Parameters<typeof client.sendbatch.post>[1]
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
  const mutationDefaults = getPostSendbatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
