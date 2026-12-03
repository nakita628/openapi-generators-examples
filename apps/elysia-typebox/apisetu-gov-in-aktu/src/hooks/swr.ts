import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDgcerKey() {
  return ['dgcer'] as const
}

export function getDgmstKey() {
  return ['dgmst'] as const
}

export function getPostDgcerCertificateKey() {
  return ['dgcer', '/dgcer/certificate', 'POST'] as const
}

export function usePostDgcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dgcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dgcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dgcer.certificate.post>[0]
      options?: Parameters<typeof client.dgcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDgcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dgcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dgcer.certificate.post>[0]
        options?: Parameters<typeof client.dgcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dgcer.certificate.post>[0]
            options?: Parameters<typeof client.dgcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dgcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDgmstCertificateKey() {
  return ['dgmst', '/dgmst/certificate', 'POST'] as const
}

export function usePostDgmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dgmst.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dgmst.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dgmst.certificate.post>[0]
      options?: Parameters<typeof client.dgmst.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDgmstCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dgmst.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dgmst.certificate.post>[0]
        options?: Parameters<typeof client.dgmst.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dgmst.certificate.post>[0]
            options?: Parameters<typeof client.dgmst.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dgmst.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
