import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOpinionsKey() {
  return ['opinions'] as const
}

export function getPostOpinionsKey() {
  return ['opinions', '/opinions', 'POST'] as const
}

export function usePostOpinions<
  TError = Exclude<Awaited<ReturnType<typeof client.opinions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.opinions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.opinions.post>[0]
      options?: Parameters<typeof client.opinions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOpinionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.opinions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.opinions.post>[0]
        options?: Parameters<typeof client.opinions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.opinions.post>[0]
            options?: Parameters<typeof client.opinions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.opinions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
