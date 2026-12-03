import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostV1AmpUrlsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ampUrls:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AmpUrlsBatchGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
