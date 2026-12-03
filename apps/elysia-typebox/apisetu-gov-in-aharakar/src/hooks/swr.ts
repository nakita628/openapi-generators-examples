import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRatcrKey() {
  return ['ratcr'] as const
}

export function getPostRatcrCertificateKey() {
  return ['ratcr', '/ratcr/certificate', 'POST'] as const
}

export function usePostRatcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ratcr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ratcr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ratcr.certificate.post>[0]
      options?: Parameters<typeof client.ratcr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRatcrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ratcr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ratcr.certificate.post>[0]
        options?: Parameters<typeof client.ratcr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ratcr.certificate.post>[0]
            options?: Parameters<typeof client.ratcr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ratcr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
