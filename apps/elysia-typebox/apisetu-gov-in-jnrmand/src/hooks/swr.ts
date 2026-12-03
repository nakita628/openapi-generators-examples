import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTrcerKey() {
  return ['trcer'] as const
}

export function getPostTrcerCertificateKey() {
  return ['trcer', '/trcer/certificate', 'POST'] as const
}

export function usePostTrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.trcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.trcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.trcer.certificate.post>[0]
      options?: Parameters<typeof client.trcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.trcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.trcer.certificate.post>[0]
        options?: Parameters<typeof client.trcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.trcer.certificate.post>[0]
            options?: Parameters<typeof client.trcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.trcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
