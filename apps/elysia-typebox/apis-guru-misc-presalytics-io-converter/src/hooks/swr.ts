import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSvgconvertKey() {
  return ['svgconvert'] as const
}

export function getPostSvgconvertKey() {
  return ['svgconvert', '/svgconvert', 'POST'] as const
}

export function usePostSvgconvert<
  TError = Exclude<Awaited<ReturnType<typeof client.svgconvert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.svgconvert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.svgconvert.post>[0]
      options?: Parameters<typeof client.svgconvert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSvgconvertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.svgconvert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.svgconvert.post>[0]
        options?: Parameters<typeof client.svgconvert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.svgconvert.post>[0]
            options?: Parameters<typeof client.svgconvert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.svgconvert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
