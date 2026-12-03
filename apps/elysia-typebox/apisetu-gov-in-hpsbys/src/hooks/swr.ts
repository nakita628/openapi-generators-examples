import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRsbycKey() {
  return ['rsbyc'] as const
}

export function getPostRsbycCertificateKey() {
  return ['rsbyc', '/rsbyc/certificate', 'POST'] as const
}

export function usePostRsbycCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rsbyc.certificate.post>[0]
      options?: Parameters<typeof client.rsbyc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRsbycCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rsbyc.certificate.post>[0]
        options?: Parameters<typeof client.rsbyc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rsbyc.certificate.post>[0]
            options?: Parameters<typeof client.rsbyc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rsbyc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
