import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1FlightsComputeFlightEmissionsKey() {
  return ['v1', '/v1/flights:computeFlightEmissions', 'POST'] as const
}

export function usePostV1FlightsComputeFlightEmissions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[0]
      options?: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlightsComputeFlightEmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[0]
        options?: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[0]
            options?: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['flights:computeFlightEmissions'].post(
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
