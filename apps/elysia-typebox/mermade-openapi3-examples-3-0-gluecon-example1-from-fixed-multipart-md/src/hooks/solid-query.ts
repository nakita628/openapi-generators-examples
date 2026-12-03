import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSubmitKey() {
  return ['submit'] as const
}

export function getPostSubmitMutationKey() {
  return ['submit', '/submit', 'POST'] as const
}

export function getPostSubmitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.submit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.submit.post>[0]
      options?: Parameters<typeof client.submit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.submit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.submit.post>[0]
            options?: Parameters<typeof client.submit.post>[1]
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
    const mutationDefaults = getPostSubmitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
