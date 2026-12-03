import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getRequestKey() {
  return ['request'] as const
}

export function getPostRequestMutationKey() {
  return ['request', '/request', 'POST'] as const
}

export function getPostRequestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.request.post>[0]
      options?: Parameters<typeof client.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.request.post>[0]
            options?: Parameters<typeof client.request.post>[1]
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
    const mutationDefaults = getPostRequestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
