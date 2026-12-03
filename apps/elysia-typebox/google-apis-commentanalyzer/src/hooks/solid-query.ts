import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getPostV1alpha1CommentsAnalyzeMutationKey() {
  return ['v1alpha1', '/v1alpha1/comments:analyze', 'POST'] as const
}

export function getPostV1alpha1CommentsAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1CommentsAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['comments:analyze'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1alpha1CommentsAnalyze<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['comments:analyze']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['comments:analyze']['post']>[1]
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
    const mutationDefaults = getPostV1alpha1CommentsAnalyzeMutationOptions<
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

export function getPostV1alpha1CommentsSuggestscoreMutationKey() {
  return ['v1alpha1', '/v1alpha1/comments:suggestscore', 'POST'] as const
}

export function getPostV1alpha1CommentsSuggestscoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1CommentsSuggestscoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['comments:suggestscore'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1alpha1CommentsSuggestscore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['comments:suggestscore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['comments:suggestscore']['post']>[1]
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
    const mutationDefaults = getPostV1alpha1CommentsSuggestscoreMutationOptions<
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
