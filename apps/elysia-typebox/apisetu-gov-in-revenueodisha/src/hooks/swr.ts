import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRdcerKey() {
  return ['rdcer'] as const
}

export function getRor1bKey() {
  return ['ror1b'] as const
}

export function getPostRdcerCertificateKey() {
  return ['rdcer', '/rdcer/certificate', 'POST'] as const
}

export function usePostRdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rdcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rdcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rdcer.certificate.post>[0]
      options?: Parameters<typeof client.rdcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRdcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rdcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rdcer.certificate.post>[0]
        options?: Parameters<typeof client.rdcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rdcer.certificate.post>[0]
            options?: Parameters<typeof client.rdcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rdcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRor1bCertificateKey() {
  return ['ror1b', '/ror1b/certificate', 'POST'] as const
}

export function usePostRor1bCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ror1b.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ror1b.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ror1b.certificate.post>[0]
      options?: Parameters<typeof client.ror1b.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRor1bCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ror1b.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ror1b.certificate.post>[0]
        options?: Parameters<typeof client.ror1b.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ror1b.certificate.post>[0]
            options?: Parameters<typeof client.ror1b.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ror1b.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
