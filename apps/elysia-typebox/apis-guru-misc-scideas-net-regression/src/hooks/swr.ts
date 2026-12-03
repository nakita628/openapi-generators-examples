import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRegressionKey() {
  return ['regression'] as const
}

export function getPostRegressionApiKey() {
  return ['regression', '/regression/api', 'POST'] as const
}

export function usePostRegressionApi<
  TError = Exclude<Awaited<ReturnType<typeof client.regression.api.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.regression.api.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.regression.api.post>[0]
      options?: Parameters<typeof client.regression.api.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegressionApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.regression.api.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.regression.api.post>[0]
        options?: Parameters<typeof client.regression.api.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.regression.api.post>[0]
            options?: Parameters<typeof client.regression.api.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.regression.api.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
