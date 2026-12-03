import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getStatusKey() {
  return ['status'] as const
}

export function getPostStatusKey() {
  return ['status', '/status', 'POST'] as const
}

export function usePostStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.status.post>[0]
      options?: Parameters<typeof client.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.status.post>[0]
        options?: Parameters<typeof client.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.status.post>[0]
            options?: Parameters<typeof client.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
