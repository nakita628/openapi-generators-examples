import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetMediaKey() {
  return ['getMedia'] as const
}

export function getPostGetMediaMutationKey() {
  return ['getMedia', '/getMedia', 'POST'] as const
}

export function getPostGetMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getMedia.post>[0]
      options?: Parameters<typeof client.getMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.getMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getMedia.post>[0]
            options?: Parameters<typeof client.getMedia.post>[1]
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
    const mutationDefaults = getPostGetMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
