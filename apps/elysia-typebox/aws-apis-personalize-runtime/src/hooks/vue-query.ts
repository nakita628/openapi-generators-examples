import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostPersonalizeRanking<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPersonalizeRankingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recommendations.post>[0]
            options?: Parameters<typeof client.recommendations.post>[1]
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
  const mutationDefaults = getPostRecommendationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
