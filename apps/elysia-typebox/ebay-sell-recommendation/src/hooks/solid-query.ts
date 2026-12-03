import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFindKey() {
  return ['find'] as const
}

export function getPostFindMutationKey() {
  return ['find', '/find', 'POST'] as const
}

export function getPostFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.find.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.find.post>[0]
      options: Parameters<typeof client.find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFind<
  TError = Exclude<Awaited<ReturnType<typeof client.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.find.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.find.post>[0]
            options: Parameters<typeof client.find.post>[1]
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
    const mutationDefaults = getPostFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
