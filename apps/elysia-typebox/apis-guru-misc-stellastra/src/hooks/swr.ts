import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPostReviewKey() {
  return ['post-review'] as const
}

export function getPostPostReviewKey() {
  return ['post-review', '/post-review', 'POST'] as const
}

export function usePostPostReview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['post-review']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['post-review']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['post-review']['post']>[0]
      options: Parameters<(typeof client)['post-review']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['post-review']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['post-review']['post']>[0]
        options: Parameters<(typeof client)['post-review']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['post-review']['post']>[0]
            options: Parameters<(typeof client)['post-review']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['post-review'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
