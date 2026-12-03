import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPerfectpdfKey() {
  return ['perfectpdf'] as const
}

export function getPostPerfectpdfApiKey() {
  return ['perfectpdf', '/perfectpdf/api', 'POST'] as const
}

export function usePostPerfectpdfApi<
  TError = Exclude<Awaited<ReturnType<typeof client.perfectpdf.api.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.perfectpdf.api.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.perfectpdf.api.post>[0]
      options?: Parameters<typeof client.perfectpdf.api.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPerfectpdfApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.perfectpdf.api.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.perfectpdf.api.post>[0]
        options?: Parameters<typeof client.perfectpdf.api.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.perfectpdf.api.post>[0]
            options?: Parameters<typeof client.perfectpdf.api.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.perfectpdf.api.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
