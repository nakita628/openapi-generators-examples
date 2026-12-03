import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPostKey() {
  return ['post'] as const
}

export function getPostPostMutationKey() {
  return ['post', '/post', 'POST'] as const
}

export function getPostPostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.post.post>[0]
      options?: Parameters<typeof client.post.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPost<
  TError = Exclude<Awaited<ReturnType<typeof client.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.post.post>[0]
            options?: Parameters<typeof client.post.post>[1]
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
    const mutationDefaults = getPostPostMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
