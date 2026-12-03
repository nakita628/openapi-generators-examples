import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostCheckCode<
  TError = Exclude<Awaited<ReturnType<typeof client.checkCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkCode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checkCode.post>[0]
            options?: Parameters<typeof client.checkCode.post>[1]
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
    const mutationDefaults = getPostCheckCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSendCode<
  TError = Exclude<Awaited<ReturnType<typeof client.sendCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendCode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendCode.post>[0]
            options?: Parameters<typeof client.sendCode.post>[1]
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
    const mutationDefaults = getPostSendCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
