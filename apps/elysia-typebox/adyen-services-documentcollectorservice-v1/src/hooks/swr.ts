import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrossBorderInvoicesKey() {
  return ['crossBorderInvoices'] as const
}

export function getPostCrossBorderInvoicesKey() {
  return ['crossBorderInvoices', '/crossBorderInvoices', 'POST'] as const
}

export function usePostCrossBorderInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crossBorderInvoices.post>[0]
      options?: Parameters<typeof client.crossBorderInvoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrossBorderInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crossBorderInvoices.post>[0]
        options?: Parameters<typeof client.crossBorderInvoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crossBorderInvoices.post>[0]
            options?: Parameters<typeof client.crossBorderInvoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crossBorderInvoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
