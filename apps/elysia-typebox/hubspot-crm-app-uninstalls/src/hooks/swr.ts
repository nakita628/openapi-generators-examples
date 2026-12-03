import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppinstallsKey() {
  return ['appinstalls'] as const
}

export function getDeleteAppinstalls202609ExternalInstallKey() {
  return ['appinstalls', '/appinstalls/2026-09/external-install', 'DELETE'] as const
}

export function useDeleteAppinstalls202609ExternalInstall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.appinstalls)['2026-09']['external-install']['delete']>[0]
      options?: Parameters<(typeof client.appinstalls)['2026-09']['external-install']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppinstalls202609ExternalInstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.appinstalls)['2026-09']['external-install']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.appinstalls)['2026-09']['external-install']['delete']>[0]
        options?: Parameters<
          (typeof client.appinstalls)['2026-09']['external-install']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.appinstalls)['2026-09']['external-install']['delete']
            >[0]
            options?: Parameters<
              (typeof client.appinstalls)['2026-09']['external-install']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.appinstalls['2026-09']['external-install'].delete(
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
