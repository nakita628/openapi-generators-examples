import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1ParentMessagesSendKey() {
  return ['v1', '/v1/{parent}/messages:send', 'POST'] as const
}

export function usePostV1ParentMessagesSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ParentMessagesSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params)['messages:send'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
