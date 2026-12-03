import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getNbcerKey() {
  return ['nbcer'] as const
}

export function getPostNbcerCertificateKey() {
  return ['nbcer', '/nbcer/certificate', 'POST'] as const
}

export function usePostNbcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nbcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nbcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nbcer.certificate.post>[0]
      options?: Parameters<typeof client.nbcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNbcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nbcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nbcer.certificate.post>[0]
        options?: Parameters<typeof client.nbcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nbcer.certificate.post>[0]
            options?: Parameters<typeof client.nbcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nbcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
