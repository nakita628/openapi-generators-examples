import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getPostAuthKey() {
  return ['auth', '/auth', 'POST'] as const
}

export function usePostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.post>[0]
      options: Parameters<typeof client.auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.post>[0]
        options: Parameters<typeof client.auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.post>[0]
            options: Parameters<typeof client.auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
