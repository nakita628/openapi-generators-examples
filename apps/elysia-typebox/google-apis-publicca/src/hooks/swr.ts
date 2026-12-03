import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getPostV1beta1ParentExternalAccountKeysKey() {
  return ['v1beta1', '/v1beta1/{parent}/externalAccountKeys', 'POST'] as const
}

export function usePostV1beta1ParentExternalAccountKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ParentExternalAccountKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1beta1(params)
          .externalAccountKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
