import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getLpgsvKey() {
  return ['lpgsv'] as const
}

export function getLpgtvKey() {
  return ['lpgtv'] as const
}

export function getPostLpgsvCertificateKey() {
  return ['lpgsv', '/lpgsv/certificate', 'POST'] as const
}

export function usePostLpgsvCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lpgsv.certificate.post>[0]
      options?: Parameters<typeof client.lpgsv.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLpgsvCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lpgsv.certificate.post>[0]
        options?: Parameters<typeof client.lpgsv.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lpgsv.certificate.post>[0]
            options?: Parameters<typeof client.lpgsv.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lpgsv.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLpgtvCertificateKey() {
  return ['lpgtv', '/lpgtv/certificate', 'POST'] as const
}

export function usePostLpgtvCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lpgtv.certificate.post>[0]
      options?: Parameters<typeof client.lpgtv.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLpgtvCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lpgtv.certificate.post>[0]
        options?: Parameters<typeof client.lpgtv.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lpgtv.certificate.post>[0]
            options?: Parameters<typeof client.lpgtv.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lpgtv.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
