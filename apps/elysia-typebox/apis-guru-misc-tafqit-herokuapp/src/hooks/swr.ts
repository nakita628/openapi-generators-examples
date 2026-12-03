import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConvertKey() {
  return ['convert'] as const
}

export function getPostConvertKey() {
  return ['convert', '/convert', 'POST'] as const
}

export function usePostConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.convert.post>[0]
      options?: Parameters<typeof client.convert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.convert.post>[0]
        options?: Parameters<typeof client.convert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.convert.post>[0]
            options?: Parameters<typeof client.convert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.convert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
