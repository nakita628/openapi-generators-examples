import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getPostV1alpha1CommentsAnalyzeKey() {
  return ['v1alpha1', '/v1alpha1/comments:analyze', 'POST'] as const
}

export function usePostV1alpha1CommentsAnalyze<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1CommentsAnalyzeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['comments:analyze'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1alpha1CommentsSuggestscoreKey() {
  return ['v1alpha1', '/v1alpha1/comments:suggestscore', 'POST'] as const
}

export function usePostV1alpha1CommentsSuggestscore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1CommentsSuggestscoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['comments:suggestscore'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
