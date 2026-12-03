import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCncerKey() {
  return ['cncer'] as const
}

export function getMutanKey() {
  return ['mutan'] as const
}

export function getPostCncerCertificateKey() {
  return ['cncer', '/cncer/certificate', 'POST'] as const
}

export function usePostCncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cncer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cncer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cncer.certificate.post>[0]
      options?: Parameters<typeof client.cncer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCncerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cncer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cncer.certificate.post>[0]
        options?: Parameters<typeof client.cncer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cncer.certificate.post>[0]
            options?: Parameters<typeof client.cncer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cncer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMutanCertificateKey() {
  return ['mutan', '/mutan/certificate', 'POST'] as const
}

export function usePostMutanCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mutan.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mutan.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mutan.certificate.post>[0]
      options?: Parameters<typeof client.mutan.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMutanCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mutan.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mutan.certificate.post>[0]
        options?: Parameters<typeof client.mutan.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mutan.certificate.post>[0]
            options?: Parameters<typeof client.mutan.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mutan.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
