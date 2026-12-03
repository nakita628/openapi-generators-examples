import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostOpinions<
  TError = Exclude<Awaited<ReturnType<typeof client.opinions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.opinions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.opinions.post>[0]
            options?: Parameters<typeof client.opinions.post>[1]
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
  const mutationDefaults = getPostOpinionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
