import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostPostReview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['post-review']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostReviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
