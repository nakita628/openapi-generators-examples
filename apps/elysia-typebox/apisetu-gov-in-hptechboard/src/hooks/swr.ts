import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDipcrKey() {
  return ['dipcr'] as const
}

export function getPostDipcrCertificateKey() {
  return ['dipcr', '/dipcr/certificate', 'POST'] as const
}

export function usePostDipcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dipcr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dipcr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dipcr.certificate.post>[0]
      options?: Parameters<typeof client.dipcr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDipcrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dipcr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dipcr.certificate.post>[0]
        options?: Parameters<typeof client.dipcr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dipcr.certificate.post>[0]
            options?: Parameters<typeof client.dipcr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dipcr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
