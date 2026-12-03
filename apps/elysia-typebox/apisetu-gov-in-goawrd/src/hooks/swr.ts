import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getErcerKey() {
  return ['ercer'] as const
}

export function getPfdawKey() {
  return ['pfdaw'] as const
}

export function getTpcerKey() {
  return ['tpcer'] as const
}

export function getPostErcerCertificateKey() {
  return ['ercer', '/ercer/certificate', 'POST'] as const
}

export function usePostErcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ercer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ercer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ercer.certificate.post>[0]
      options?: Parameters<typeof client.ercer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostErcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ercer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ercer.certificate.post>[0]
        options?: Parameters<typeof client.ercer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ercer.certificate.post>[0]
            options?: Parameters<typeof client.ercer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ercer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPfdawCertificateKey() {
  return ['pfdaw', '/pfdaw/certificate', 'POST'] as const
}

export function usePostPfdawCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pfdaw.certificate.post>[0]
      options?: Parameters<typeof client.pfdaw.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPfdawCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pfdaw.certificate.post>[0]
        options?: Parameters<typeof client.pfdaw.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pfdaw.certificate.post>[0]
            options?: Parameters<typeof client.pfdaw.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pfdaw.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTpcerCertificateKey() {
  return ['tpcer', '/tpcer/certificate', 'POST'] as const
}

export function usePostTpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tpcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tpcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tpcer.certificate.post>[0]
      options?: Parameters<typeof client.tpcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTpcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tpcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tpcer.certificate.post>[0]
        options?: Parameters<typeof client.tpcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tpcer.certificate.post>[0]
            options?: Parameters<typeof client.tpcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tpcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
