import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getTranslateKey() {
  return ['translate'] as const
}

export function getPostTranslateMutationKey() {
  return ['translate', '/translate', 'POST'] as const
}

export function getPostTranslateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.translate.post>[0]
      options?: Parameters<typeof client.translate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.translate.post>[0]
            options?: Parameters<typeof client.translate.post>[1]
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
    const mutationDefaults = getPostTranslateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
