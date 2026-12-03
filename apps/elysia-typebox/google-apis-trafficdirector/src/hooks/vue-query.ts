import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2DiscoveryClientStatusMutationKey() {
  return ['v2', '/v2/discovery:client_status', 'POST'] as const
}

export function getPostV2DiscoveryClientStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['discovery:client_status']['post']>[0]
      options?: Parameters<(typeof client.v2)['discovery:client_status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DiscoveryClientStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['discovery:client_status'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DiscoveryClientStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['discovery:client_status']['post']>[0]
            options?: Parameters<(typeof client.v2)['discovery:client_status']['post']>[1]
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
  const mutationDefaults = getPostV2DiscoveryClientStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
