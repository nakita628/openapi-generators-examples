import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1FlightsComputeFlightEmissionsMutationKey() {
  return ['v1', '/v1/flights:computeFlightEmissions', 'POST'] as const
}

export function getPostV1FlightsComputeFlightEmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[0]
      options?: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlightsComputeFlightEmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['flights:computeFlightEmissions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1FlightsComputeFlightEmissions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['flights:computeFlightEmissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[0]
          options?: Parameters<(typeof client.v1)['flights:computeFlightEmissions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1FlightsComputeFlightEmissionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
