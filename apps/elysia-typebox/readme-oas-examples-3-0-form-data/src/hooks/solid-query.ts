import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingMutationKey() {
  return ['anything', '/anything', 'POST'] as const
}

export function getPostAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.post>[0]
      options?: Parameters<typeof client.anything.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.post>[0]
            options?: Parameters<typeof client.anything.post>[1]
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
    const mutationDefaults = getPostAnythingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
