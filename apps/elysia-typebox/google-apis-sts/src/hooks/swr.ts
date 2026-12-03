import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getPostV1betaTokenKey() {
  return ['v1beta', '/v1beta/token', 'POST'] as const
}

export function usePostV1betaToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1beta.token.post>[0]
      options?: Parameters<typeof client.v1beta.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1betaTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1beta.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1beta.token.post>[0]
        options?: Parameters<typeof client.v1beta.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1beta.token.post>[0]
            options?: Parameters<typeof client.v1beta.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
