import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDrvlcKey() {
  return ['drvlc'] as const
}

export function getRvcerKey() {
  return ['rvcer'] as const
}

export function getPostDrvlcCertificateKey() {
  return ['drvlc', '/drvlc/certificate', 'POST'] as const
}

export function usePostDrvlcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.drvlc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.drvlc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.drvlc.certificate.post>[0]
      options?: Parameters<typeof client.drvlc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDrvlcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.drvlc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.drvlc.certificate.post>[0]
        options?: Parameters<typeof client.drvlc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.drvlc.certificate.post>[0]
            options?: Parameters<typeof client.drvlc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.drvlc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRvcerCertificateKey() {
  return ['rvcer', '/rvcer/certificate', 'POST'] as const
}

export function usePostRvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rvcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rvcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rvcer.certificate.post>[0]
      options?: Parameters<typeof client.rvcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRvcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rvcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rvcer.certificate.post>[0]
        options?: Parameters<typeof client.rvcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rvcer.certificate.post>[0]
            options?: Parameters<typeof client.rvcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rvcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
