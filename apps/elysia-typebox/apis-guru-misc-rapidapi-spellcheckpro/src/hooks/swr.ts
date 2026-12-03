import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCheckSpellingKey() {
  return ['check_spelling'] as const
}

export function getPostCheckSpellingKey() {
  return ['check_spelling', '/check_spelling', 'POST'] as const
}

export function usePostCheckSpelling<
  TError = Exclude<Awaited<ReturnType<typeof client.check_spelling.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_spelling.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.check_spelling.post>[0]
      options?: Parameters<typeof client.check_spelling.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckSpellingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.check_spelling.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.check_spelling.post>[0]
        options?: Parameters<typeof client.check_spelling.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.check_spelling.post>[0]
            options?: Parameters<typeof client.check_spelling.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.check_spelling.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
