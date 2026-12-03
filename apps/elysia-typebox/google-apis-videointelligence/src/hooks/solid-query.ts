import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1p3beta1Key() {
  return ['v1p3beta1'] as const
}

export function getPostV1p3beta1VideosAnnotateMutationKey() {
  return ['v1p3beta1', '/v1p3beta1/videos:annotate', 'POST'] as const
}

export function getPostV1p3beta1VideosAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p3beta1VideosAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1p3beta1['videos:annotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1p3beta1VideosAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[1]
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
    const mutationDefaults = getPostV1p3beta1VideosAnnotateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
