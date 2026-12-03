import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEscerKey() {
  return ['escer'] as const
}

export function getSkcerKey() {
  return ['skcer'] as const
}

export function getPostEscerCertificateKey() {
  return ['escer', '/escer/certificate', 'POST'] as const
}

export function usePostEscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.escer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.escer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.escer.certificate.post>[0]
      options?: Parameters<typeof client.escer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEscerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.escer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.escer.certificate.post>[0]
        options?: Parameters<typeof client.escer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.escer.certificate.post>[0]
            options?: Parameters<typeof client.escer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.escer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSkcerCertificateKey() {
  return ['skcer', '/skcer/certificate', 'POST'] as const
}

export function usePostSkcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.skcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.skcer.certificate.post>[0]
      options?: Parameters<typeof client.skcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.skcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.skcer.certificate.post>[0]
        options?: Parameters<typeof client.skcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.skcer.certificate.post>[0]
            options?: Parameters<typeof client.skcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.skcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
