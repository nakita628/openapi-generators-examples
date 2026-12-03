import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRequestKey() {
  return ['request'] as const
}

export function getPostRequestKey() {
  return ['request', '/request', 'POST'] as const
}

export function usePostRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.request.post>[0]
      options?: Parameters<typeof client.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.request.post>[0]
        options?: Parameters<typeof client.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.request.post>[0]
            options?: Parameters<typeof client.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
