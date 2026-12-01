import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getShopKey() {
  return ['shop'] as const
}

export function getPostShopV3MissionMutationKey() {
  return ['shop', '/shop/v3/mission', 'POST'] as const
}

export function getPostShopV3MissionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.v3.mission.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shop.v3.mission.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shop.v3.mission.post>[0]
      options?: Parameters<typeof client.shop.v3.mission.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShopV3MissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shop.v3.mission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShopV3Mission<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.v3.mission.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shop.v3.mission.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shop.v3.mission.post>[0]
          options?: Parameters<typeof client.shop.v3.mission.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShopV3MissionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
