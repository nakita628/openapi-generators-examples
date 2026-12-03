import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVochseKey() {
  return ['vochse'] as const
}

export function getPostVochseCertificateKey() {
  return ['vochse', '/vochse/certificate', 'POST'] as const
}

export function usePostVochseCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vochse.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vochse.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vochse.certificate.post>[0]
      options?: Parameters<typeof client.vochse.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVochseCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vochse.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vochse.certificate.post>[0]
        options?: Parameters<typeof client.vochse.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vochse.certificate.post>[0]
            options?: Parameters<typeof client.vochse.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vochse.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
