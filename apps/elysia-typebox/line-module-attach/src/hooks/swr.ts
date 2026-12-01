import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getModuleKey() {
  return ['module'] as const
}

export function getPostModuleAuthV1TokenKey() {
  return ['module', '/module/auth/v1/token', 'POST'] as const
}

export function usePostModuleAuthV1Token<
  TError = Exclude<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.module.auth.v1.token.post>[0]
      options?: Parameters<typeof client.module.auth.v1.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostModuleAuthV1TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.module.auth.v1.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.module.auth.v1.token.post>[0]
        options?: Parameters<typeof client.module.auth.v1.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.module.auth.v1.token.post>[0]
            options?: Parameters<typeof client.module.auth.v1.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.module.auth.v1.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
