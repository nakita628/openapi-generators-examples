import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getRegressionKey() {
  return ['regression'] as const
}

export function getPostRegressionApiMutationKey() {
  return ['regression', '/regression/api', 'POST'] as const
}

export function getPostRegressionApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.regression.api.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.regression.api.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.regression.api.post>[0]
      options?: Parameters<typeof client.regression.api.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegressionApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regression.api.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegressionApi<
  TError = Exclude<Awaited<ReturnType<typeof client.regression.api.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.regression.api.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.regression.api.post>[0]
          options?: Parameters<typeof client.regression.api.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegressionApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
