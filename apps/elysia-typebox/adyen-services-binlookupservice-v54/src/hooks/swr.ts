import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGet3dsAvailabilityKey() {
  return ['get3dsAvailability'] as const
}

export function getGetCostEstimateKey() {
  return ['getCostEstimate'] as const
}

export function getPostGet3dsAvailabilityKey() {
  return ['get3dsAvailability', '/get3dsAvailability', 'POST'] as const
}

export function usePostGet3dsAvailability<
  TError = Exclude<Awaited<ReturnType<typeof client.get3dsAvailability.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get3dsAvailability.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get3dsAvailability.post>[0]
      options?: Parameters<typeof client.get3dsAvailability.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGet3dsAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get3dsAvailability.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get3dsAvailability.post>[0]
        options?: Parameters<typeof client.get3dsAvailability.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get3dsAvailability.post>[0]
            options?: Parameters<typeof client.get3dsAvailability.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get3dsAvailability.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetCostEstimateKey() {
  return ['getCostEstimate', '/getCostEstimate', 'POST'] as const
}

export function usePostGetCostEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.getCostEstimate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getCostEstimate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getCostEstimate.post>[0]
      options?: Parameters<typeof client.getCostEstimate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetCostEstimateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getCostEstimate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getCostEstimate.post>[0]
        options?: Parameters<typeof client.getCostEstimate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getCostEstimate.post>[0]
            options?: Parameters<typeof client.getCostEstimate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getCostEstimate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
