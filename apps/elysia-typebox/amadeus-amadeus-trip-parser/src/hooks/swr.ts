import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTravelKey() {
  return ['travel'] as const
}

export function getPostTravelTripParserKey() {
  return ['travel', '/travel/trip-parser', 'POST'] as const
}

export function usePostTravelTripParser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.travel)['trip-parser']['post']>[0]
      options?: Parameters<(typeof client.travel)['trip-parser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTravelTripParserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.travel)['trip-parser']['post']>[0]
        options?: Parameters<(typeof client.travel)['trip-parser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.travel)['trip-parser']['post']>[0]
            options?: Parameters<(typeof client.travel)['trip-parser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.travel['trip-parser'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
