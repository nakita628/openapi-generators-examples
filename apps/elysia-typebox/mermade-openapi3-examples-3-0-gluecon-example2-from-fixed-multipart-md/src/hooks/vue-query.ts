import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.submit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.submit.post>[0]
            options?: Parameters<typeof client.submit.post>[1]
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
  const mutationDefaults = getPostSubmitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
