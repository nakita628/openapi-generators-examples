import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGet3dsAvailabilityKey() {
  return ['get3dsAvailability'] as const
}

export function getGetCostEstimateKey() {
  return ['getCostEstimate'] as const
}

export function getPostGet3dsAvailabilityMutationKey() {
  return ['get3dsAvailability', '/get3dsAvailability', 'POST'] as const
}

export function getPostGet3dsAvailabilityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get3dsAvailability.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get3dsAvailability.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get3dsAvailability.post>[0]
      options?: Parameters<typeof client.get3dsAvailability.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGet3dsAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get3dsAvailability.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGet3dsAvailability<
  TError = Exclude<Awaited<ReturnType<typeof client.get3dsAvailability.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.get3dsAvailability.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.get3dsAvailability.post>[0]
            options?: Parameters<typeof client.get3dsAvailability.post>[1]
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
  const mutationDefaults = getPostGet3dsAvailabilityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetCostEstimateMutationKey() {
  return ['getCostEstimate', '/getCostEstimate', 'POST'] as const
}

export function getPostGetCostEstimateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getCostEstimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getCostEstimate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getCostEstimate.post>[0]
      options?: Parameters<typeof client.getCostEstimate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetCostEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getCostEstimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetCostEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.getCostEstimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getCostEstimate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getCostEstimate.post>[0]
            options?: Parameters<typeof client.getCostEstimate.post>[1]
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
  const mutationDefaults = getPostGetCostEstimateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
