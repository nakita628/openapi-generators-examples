import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVersionV1VersionKey() {
  return ['version.v1.Version'] as const
}

export function getPostVersionV1VersionVersionKey() {
  return ['version.v1.Version', '/version.v1.Version/Version', 'POST'] as const
}

export function usePostVersionV1VersionVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[0]
      options: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVersionV1VersionVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['version.v1.Version']['Version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[0]
        options: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[0]
            options: Parameters<(typeof client)['version.v1.Version']['Version']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['version.v1.Version'].Version.post(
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
