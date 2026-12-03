import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSmsKey() {
  return ['sms'] as const
}

export function getVoiceKey() {
  return ['voice'] as const
}

export function getPostSmsMutationKey() {
  return ['sms', '/sms', 'POST'] as const
}

export function getPostSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sms.post>[0]
      options: Parameters<typeof client.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSms<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sms.post>[0]
            options: Parameters<typeof client.sms.post>[1]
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
    const mutationDefaults = getPostSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVoiceMutationKey() {
  return ['voice', '/voice', 'POST'] as const
}

export function getPostVoiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.voice.post>[0]
      options: Parameters<typeof client.voice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.voice.post>[0]
            options: Parameters<typeof client.voice.post>[1]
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
    const mutationDefaults = getPostVoiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
