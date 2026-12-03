import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getTravelKey() {
  return ['travel'] as const
}

export function getPostTravelTripParserMutationKey() {
  return ['travel', '/travel/trip-parser', 'POST'] as const
}

export function getPostTravelTripParserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.travel)['trip-parser']['post']>[0]
      options?: Parameters<(typeof client.travel)['trip-parser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTravelTripParserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.travel['trip-parser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTravelTripParser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.travel)['trip-parser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.travel)['trip-parser']['post']>[0]
            options?: Parameters<(typeof client.travel)['trip-parser']['post']>[1]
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
  const mutationDefaults = getPostTravelTripParserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
