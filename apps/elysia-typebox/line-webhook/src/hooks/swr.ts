import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCallbackKey() {
  return ['callback'] as const
}

export function getPostCallbackKey() {
  return ['callback', '/callback', 'POST'] as const
}

export function usePostCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.callback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.callback.post>[0]
      options?: Parameters<typeof client.callback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.callback.post>[0]
        options?: Parameters<typeof client.callback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.callback.post>[0]
            options?: Parameters<typeof client.callback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.callback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
