import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGetMediaKey() {
  return ['getMedia'] as const
}

export function getPostGetMediaKey() {
  return ['getMedia', '/getMedia', 'POST'] as const
}

export function usePostGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.getMedia.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getMedia.post>[0]
      options?: Parameters<typeof client.getMedia.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getMedia.post>[0]
        options?: Parameters<typeof client.getMedia.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getMedia.post>[0]
            options?: Parameters<typeof client.getMedia.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getMedia.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
