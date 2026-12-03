import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPersonalizeRankingKey() {
  return ['personalize-ranking'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getPostPersonalizeRankingMutationKey() {
  return ['personalize-ranking', '/personalize-ranking', 'POST'] as const
}

export function getPostPersonalizeRankingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['personalize-ranking']['post']>[0]
      options?: Parameters<(typeof client)['personalize-ranking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPersonalizeRankingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['personalize-ranking'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPersonalizeRanking<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['personalize-ranking']['post']>[0]
            options?: Parameters<(typeof client)['personalize-ranking']['post']>[1]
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
    const mutationDefaults = getPostPersonalizeRankingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecommendationsMutationKey() {
  return ['recommendations', '/recommendations', 'POST'] as const
}

export function getPostRecommendationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recommendations.post>[0]
      options?: Parameters<typeof client.recommendations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recommendations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recommendations.post>[0]
            options?: Parameters<typeof client.recommendations.post>[1]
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
    const mutationDefaults = getPostRecommendationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
