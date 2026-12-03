import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFmcerKey() {
  return ['fmcer'] as const
}

export function getPostFmcerCertificateKey() {
  return ['fmcer', '/fmcer/certificate', 'POST'] as const
}

export function usePostFmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fmcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fmcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fmcer.certificate.post>[0]
      options?: Parameters<typeof client.fmcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFmcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fmcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fmcer.certificate.post>[0]
        options?: Parameters<typeof client.fmcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fmcer.certificate.post>[0]
            options?: Parameters<typeof client.fmcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fmcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
