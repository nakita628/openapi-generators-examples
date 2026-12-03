import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSubmitKey() {
  return ['submit'] as const
}

export function getPostSubmitKey() {
  return ['submit', '/submit', 'POST'] as const
}

export function usePostSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.submit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.submit.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.submit.post>[0]
      options?: Parameters<typeof client.submit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.submit.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.submit.post>[0]
        options?: Parameters<typeof client.submit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.submit.post>[0]
            options?: Parameters<typeof client.submit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
