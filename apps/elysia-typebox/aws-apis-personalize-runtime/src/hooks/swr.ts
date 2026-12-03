import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPersonalizeRankingKey() {
  return ['personalize-ranking'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getPostPersonalizeRankingKey() {
  return ['personalize-ranking', '/personalize-ranking', 'POST'] as const
}

export function usePostPersonalizeRanking<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['personalize-ranking']['post']>[0]
      options?: Parameters<(typeof client)['personalize-ranking']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPersonalizeRankingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['personalize-ranking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['personalize-ranking']['post']>[0]
        options?: Parameters<(typeof client)['personalize-ranking']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['personalize-ranking']['post']>[0]
            options?: Parameters<(typeof client)['personalize-ranking']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['personalize-ranking'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecommendationsKey() {
  return ['recommendations', '/recommendations', 'POST'] as const
}

export function usePostRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recommendations.post>[0]
      options?: Parameters<typeof client.recommendations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recommendations.post>[0]
        options?: Parameters<typeof client.recommendations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recommendations.post>[0]
            options?: Parameters<typeof client.recommendations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recommendations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
