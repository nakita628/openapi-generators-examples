import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGovidKey() {
  return ['govid'] as const
}

export function getPhcerKey() {
  return ['phcer'] as const
}

export function getPostGovidCertificateKey() {
  return ['govid', '/govid/certificate', 'POST'] as const
}

export function usePostGovidCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.govid.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.govid.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.govid.certificate.post>[0]
      options?: Parameters<typeof client.govid.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGovidCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.govid.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.govid.certificate.post>[0]
        options?: Parameters<typeof client.govid.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.govid.certificate.post>[0]
            options?: Parameters<typeof client.govid.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.govid.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhcerCertificateKey() {
  return ['phcer', '/phcer/certificate', 'POST'] as const
}

export function usePostPhcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.phcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phcer.certificate.post>[0]
      options?: Parameters<typeof client.phcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phcer.certificate.post>[0]
        options?: Parameters<typeof client.phcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phcer.certificate.post>[0]
            options?: Parameters<typeof client.phcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
