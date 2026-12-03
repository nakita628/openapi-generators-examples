import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getNncerKey() {
  return ['nncer'] as const
}

export function getPostNncerCertificateKey() {
  return ['nncer', '/nncer/certificate', 'POST'] as const
}

export function usePostNncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nncer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nncer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nncer.certificate.post>[0]
      options?: Parameters<typeof client.nncer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNncerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nncer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nncer.certificate.post>[0]
        options?: Parameters<typeof client.nncer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nncer.certificate.post>[0]
            options?: Parameters<typeof client.nncer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nncer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
