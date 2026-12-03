import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFindKey() {
  return ['find'] as const
}

export function getPostFindKey() {
  return ['find', '/find', 'POST'] as const
}

export function usePostFind<
  TError = Exclude<Awaited<ReturnType<typeof client.find.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.find.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.find.post>[0]
      options: Parameters<typeof client.find.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.find.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.find.post>[0]
        options: Parameters<typeof client.find.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.find.post>[0]
            options: Parameters<typeof client.find.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
