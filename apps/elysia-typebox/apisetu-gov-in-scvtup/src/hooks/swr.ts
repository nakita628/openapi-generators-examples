import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSkcerKey() {
  return ['skcer'] as const
}

export function getSkmstKey() {
  return ['skmst'] as const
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

export function getPostSkmstCertificateKey() {
  return ['skmst', '/skmst/certificate', 'POST'] as const
}

export function usePostSkmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.skmst.certificate.post>[0]
      options?: Parameters<typeof client.skmst.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkmstCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.skmst.certificate.post>[0]
        options?: Parameters<typeof client.skmst.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.skmst.certificate.post>[0]
            options?: Parameters<typeof client.skmst.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.skmst.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
