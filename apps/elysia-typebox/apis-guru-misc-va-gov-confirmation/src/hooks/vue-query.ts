import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getStatusKey() {
  return ['status'] as const
}

export function getPostStatusMutationKey() {
  return ['status', '/status', 'POST'] as const
}

export function getPostStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.status.post>[0]
      options?: Parameters<typeof client.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.status.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.status.post>[0]
            options?: Parameters<typeof client.status.post>[1]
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
  const mutationDefaults = getPostStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
