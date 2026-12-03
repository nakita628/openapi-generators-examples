import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCreateTestCardRangesKey() {
  return ['createTestCardRanges'] as const
}

export function getPostCreateTestCardRangesMutationKey() {
  return ['createTestCardRanges', '/createTestCardRanges', 'POST'] as const
}

export function getPostCreateTestCardRangesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createTestCardRanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createTestCardRanges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createTestCardRanges.post>[0]
      options?: Parameters<typeof client.createTestCardRanges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateTestCardRangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createTestCardRanges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateTestCardRanges<
  TError = Exclude<Awaited<ReturnType<typeof client.createTestCardRanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.createTestCardRanges.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.createTestCardRanges.post>[0]
          options?: Parameters<typeof client.createTestCardRanges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateTestCardRangesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
