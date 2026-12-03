import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getRequestSubjectErasureKey() {
  return ['requestSubjectErasure'] as const
}

export function getPostRequestSubjectErasureMutationKey() {
  return ['requestSubjectErasure', '/requestSubjectErasure', 'POST'] as const
}

export function getPostRequestSubjectErasureMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestSubjectErasure.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestSubjectErasure.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestSubjectErasure.post>[0]
      options?: Parameters<typeof client.requestSubjectErasure.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestSubjectErasureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestSubjectErasure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestSubjectErasure<
  TError = Exclude<Awaited<ReturnType<typeof client.requestSubjectErasure.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.requestSubjectErasure.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.requestSubjectErasure.post>[0]
          options?: Parameters<typeof client.requestSubjectErasure.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestSubjectErasureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
