import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCallbackKey() {
  return ['callback'] as const
}

export function getPostCallbackMutationKey() {
  return ['callback', '/callback', 'POST'] as const
}

export function getPostCallbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.callback.post>[0]
      options?: Parameters<typeof client.callback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.callback.post>[0]
          options?: Parameters<typeof client.callback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
