import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1p3beta1Key() {
  return ['v1p3beta1'] as const
}

export function getPostV1p3beta1VideosAnnotateKey() {
  return ['v1p3beta1', '/v1p3beta1/videos:annotate', 'POST'] as const
}

export function usePostV1p3beta1VideosAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p3beta1VideosAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1p3beta1)['videos:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[0]
        options?: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p3beta1)['videos:annotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1p3beta1['videos:annotate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
