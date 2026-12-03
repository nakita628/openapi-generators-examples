import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPodocKey() {
  return ['podoc'] as const
}

export function getPostPodocCertificateKey() {
  return ['podoc', '/podoc/certificate', 'POST'] as const
}

export function usePostPodocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.podoc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.podoc.certificate.post>[0]
      options?: Parameters<typeof client.podoc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPodocCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.podoc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.podoc.certificate.post>[0]
        options?: Parameters<typeof client.podoc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.podoc.certificate.post>[0]
            options?: Parameters<typeof client.podoc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.podoc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
