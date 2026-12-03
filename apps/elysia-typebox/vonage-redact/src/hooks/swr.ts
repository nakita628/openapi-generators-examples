import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTransactionKey() {
  return ['transaction'] as const
}

export function getPostTransactionKey() {
  return ['transaction', '/transaction', 'POST'] as const
}

export function usePostTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transaction.post>[0]
      options?: Parameters<typeof client.transaction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transaction.post>[0]
        options?: Parameters<typeof client.transaction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transaction.post>[0]
            options?: Parameters<typeof client.transaction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
