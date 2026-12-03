import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getBalanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(options?: Parameters<typeof client.balance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceQueryKey>
  >({
    queryKey: getBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBalance<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSend<
  TError = Exclude<Awaited<ReturnType<typeof client.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.send.post>[0]
          options: Parameters<typeof client.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostSendbatch<
  TError = Exclude<Awaited<ReturnType<typeof client.sendbatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sendbatch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sendbatch.post>[0]
          options: Parameters<typeof client.sendbatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendbatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
