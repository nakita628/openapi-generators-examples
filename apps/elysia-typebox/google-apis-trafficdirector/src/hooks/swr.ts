import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2DiscoveryClientStatusKey() {
  return ['v2', '/v2/discovery:client_status', 'POST'] as const
}

export function usePostV2DiscoveryClientStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['discovery:client_status']['post']>[0]
      options?: Parameters<(typeof client.v2)['discovery:client_status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DiscoveryClientStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['discovery:client_status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['discovery:client_status']['post']>[0]
        options?: Parameters<(typeof client.v2)['discovery:client_status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['discovery:client_status']['post']>[0]
            options?: Parameters<(typeof client.v2)['discovery:client_status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['discovery:client_status'].post(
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
