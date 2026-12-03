import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPostReviewKey() {
  return ['post-review'] as const
}

export function getPostPostReviewMutationKey() {
  return ['post-review', '/post-review', 'POST'] as const
}

export function getPostPostReviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['post-review']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['post-review']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['post-review']['post']>[0]
      options: Parameters<(typeof client)['post-review']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['post-review'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostReview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['post-review']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['post-review']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['post-review']['post']>[0]
            options: Parameters<(typeof client)['post-review']['post']>[1]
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
  const mutationDefaults = getPostPostReviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
