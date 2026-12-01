import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getShopKey() {
  return ['shop'] as const
}

export function getPostShopV3MissionKey() {
  return ['shop', '/shop/v3/mission', 'POST'] as const
}

export function usePostShopV3Mission<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.v3.mission.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shop.v3.mission.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shop.v3.mission.post>[0]
      options?: Parameters<typeof client.shop.v3.mission.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShopV3MissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shop.v3.mission.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shop.v3.mission.post>[0]
        options?: Parameters<typeof client.shop.v3.mission.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shop.v3.mission.post>[0]
            options?: Parameters<typeof client.shop.v3.mission.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shop.v3.mission.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
