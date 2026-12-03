import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getOpinionsKey() {
  return ['opinions'] as const
}

export function getPostOpinionsMutationKey() {
  return ['opinions', '/opinions', 'POST'] as const
}

export function getPostOpinionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.opinions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.opinions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.opinions.post>[0]
      options?: Parameters<typeof client.opinions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOpinionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.opinions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOpinions<
  TError = Exclude<Awaited<ReturnType<typeof client.opinions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.opinions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.opinions.post>[0]
            options?: Parameters<typeof client.opinions.post>[1]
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
    const mutationDefaults = getPostOpinionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
