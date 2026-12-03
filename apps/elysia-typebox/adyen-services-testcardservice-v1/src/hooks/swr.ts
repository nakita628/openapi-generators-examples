import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCreateTestCardRangesKey() {
  return ['createTestCardRanges'] as const
}

export function getPostCreateTestCardRangesKey() {
  return ['createTestCardRanges', '/createTestCardRanges', 'POST'] as const
}

export function usePostCreateTestCardRanges<
  TError = Exclude<Awaited<ReturnType<typeof client.createTestCardRanges.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createTestCardRanges.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createTestCardRanges.post>[0]
      options?: Parameters<typeof client.createTestCardRanges.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateTestCardRangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createTestCardRanges.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createTestCardRanges.post>[0]
        options?: Parameters<typeof client.createTestCardRanges.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createTestCardRanges.post>[0]
            options?: Parameters<typeof client.createTestCardRanges.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createTestCardRanges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
