import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTranslateKey() {
  return ['translate'] as const
}

export function getPostTranslateKey() {
  return ['translate', '/translate', 'POST'] as const
}

export function usePostTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.translate.post>[0]
      options?: Parameters<typeof client.translate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTranslateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.translate.post>[0]
        options?: Parameters<typeof client.translate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.translate.post>[0]
            options?: Parameters<typeof client.translate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.translate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
