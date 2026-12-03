import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMakePdfKey() {
  return ['make-pdf'] as const
}

export function getPostMakePdfKey() {
  return ['make-pdf', '/make-pdf', 'POST'] as const
}

export function usePostMakePdf<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['make-pdf']['post']>[0]
      options?: Parameters<(typeof client)['make-pdf']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMakePdfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['make-pdf']['post']>[0]
        options?: Parameters<(typeof client)['make-pdf']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['make-pdf']['post']>[0]
            options?: Parameters<(typeof client)['make-pdf']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['make-pdf'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
