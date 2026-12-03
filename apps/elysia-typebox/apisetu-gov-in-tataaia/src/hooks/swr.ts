import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getLicerKey() {
  return ['licer'] as const
}

export function getPrcptKey() {
  return ['prcpt'] as const
}

export function getPostLicerCertificateKey() {
  return ['licer', '/licer/certificate', 'POST'] as const
}

export function usePostLicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.licer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.licer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.licer.certificate.post>[0]
      options?: Parameters<typeof client.licer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLicerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.licer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.licer.certificate.post>[0]
        options?: Parameters<typeof client.licer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.licer.certificate.post>[0]
            options?: Parameters<typeof client.licer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.licer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPrcptCertificateKey() {
  return ['prcpt', '/prcpt/certificate', 'POST'] as const
}

export function usePostPrcptCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.prcpt.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prcpt.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prcpt.certificate.post>[0]
      options?: Parameters<typeof client.prcpt.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrcptCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prcpt.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prcpt.certificate.post>[0]
        options?: Parameters<typeof client.prcpt.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prcpt.certificate.post>[0]
            options?: Parameters<typeof client.prcpt.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prcpt.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
