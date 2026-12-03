import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getStreamsKey() {
  return ['streams'] as const
}

export function getPostStreamsKey() {
  return ['streams', '/streams', 'POST'] as const
}

export function usePostStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.streams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.streams.post>[0]
      options: Parameters<typeof client.streams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.streams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.streams.post>[0]
        options: Parameters<typeof client.streams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.streams.post>[0]
            options: Parameters<typeof client.streams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
