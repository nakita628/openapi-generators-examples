import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCheckCodeKey() {
  return ['checkCode'] as const
}

export function getSendCodeKey() {
  return ['sendCode'] as const
}

export function getPostCheckCodeMutationKey() {
  return ['checkCode', '/checkCode', 'POST'] as const
}

export function getPostCheckCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkCode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checkCode.post>[0]
      options?: Parameters<typeof client.checkCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckCode<
  TError = Exclude<Awaited<ReturnType<typeof client.checkCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkCode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checkCode.post>[0]
            options?: Parameters<typeof client.checkCode.post>[1]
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
  const mutationDefaults = getPostCheckCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSendCodeMutationKey() {
  return ['sendCode', '/sendCode', 'POST'] as const
}

export function getPostSendCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendCode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendCode.post>[0]
      options?: Parameters<typeof client.sendCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendCode<
  TError = Exclude<Awaited<ReturnType<typeof client.sendCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendCode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendCode.post>[0]
            options?: Parameters<typeof client.sendCode.post>[1]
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
  const mutationDefaults = getPostSendCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
