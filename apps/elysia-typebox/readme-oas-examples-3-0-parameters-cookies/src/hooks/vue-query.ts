import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostPost<
  TError = Exclude<Awaited<ReturnType<typeof client.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.post.post>[0]
            options?: Parameters<typeof client.post.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
