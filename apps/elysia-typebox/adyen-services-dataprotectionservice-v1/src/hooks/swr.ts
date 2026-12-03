import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRequestSubjectErasureKey() {
  return ['requestSubjectErasure'] as const
}

export function getPostRequestSubjectErasureKey() {
  return ['requestSubjectErasure', '/requestSubjectErasure', 'POST'] as const
}

export function usePostRequestSubjectErasure<
  TError = Exclude<Awaited<ReturnType<typeof client.requestSubjectErasure.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.requestSubjectErasure.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.requestSubjectErasure.post>[0]
      options?: Parameters<typeof client.requestSubjectErasure.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestSubjectErasureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.requestSubjectErasure.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.requestSubjectErasure.post>[0]
        options?: Parameters<typeof client.requestSubjectErasure.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.requestSubjectErasure.post>[0]
            options?: Parameters<typeof client.requestSubjectErasure.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.requestSubjectErasure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
