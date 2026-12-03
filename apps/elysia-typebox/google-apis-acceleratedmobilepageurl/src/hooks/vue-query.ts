import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AmpUrlsBatchGetMutationKey() {
  return ['v1', '/v1/ampUrls:batchGet', 'POST'] as const
}

export function getPostV1AmpUrlsBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ampUrls:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ampUrls:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['ampUrls:batchGet']['post']>[0]
      options?: Parameters<(typeof client.v1)['ampUrls:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AmpUrlsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['ampUrls:batchGet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AmpUrlsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ampUrls:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['ampUrls:batchGet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['ampUrls:batchGet']['post']>[0]
            options?: Parameters<(typeof client.v1)['ampUrls:batchGet']['post']>[1]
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
  const mutationDefaults = getPostV1AmpUrlsBatchGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
