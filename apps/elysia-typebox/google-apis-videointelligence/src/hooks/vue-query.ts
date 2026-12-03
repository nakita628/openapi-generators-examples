import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostV1p3beta1VideosAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1p3beta1VideosAnnotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
