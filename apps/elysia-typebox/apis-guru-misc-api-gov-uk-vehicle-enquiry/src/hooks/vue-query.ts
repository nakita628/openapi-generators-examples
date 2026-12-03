import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1VehiclesMutationKey() {
  return ['v1', '/v1/vehicles', 'POST'] as const
}

export function getPostV1VehiclesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vehicles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.vehicles.post>[0]
      options: Parameters<typeof client.v1.vehicles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VehiclesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.vehicles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Vehicles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.vehicles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.vehicles.post>[0]
            options: Parameters<typeof client.v1.vehicles.post>[1]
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
  const mutationDefaults = getPostV1VehiclesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
