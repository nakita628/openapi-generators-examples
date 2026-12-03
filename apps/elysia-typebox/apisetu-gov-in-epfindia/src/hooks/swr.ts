import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEpfscKey() {
  return ['epfsc'] as const
}

export function getPecerKey() {
  return ['pecer'] as const
}

export function getUncrdKey() {
  return ['uncrd'] as const
}

export function getPostEpfscCertificateKey() {
  return ['epfsc', '/epfsc/certificate', 'POST'] as const
}

export function usePostEpfscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.epfsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.epfsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.epfsc.certificate.post>[0]
      options?: Parameters<typeof client.epfsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEpfscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.epfsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.epfsc.certificate.post>[0]
        options?: Parameters<typeof client.epfsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.epfsc.certificate.post>[0]
            options?: Parameters<typeof client.epfsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.epfsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPecerCertificateKey() {
  return ['pecer', '/pecer/certificate', 'POST'] as const
}

export function usePostPecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pecer.certificate.post>[0]
      options?: Parameters<typeof client.pecer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPecerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pecer.certificate.post>[0]
        options?: Parameters<typeof client.pecer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pecer.certificate.post>[0]
            options?: Parameters<typeof client.pecer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pecer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUncrdCertificateKey() {
  return ['uncrd', '/uncrd/certificate', 'POST'] as const
}

export function usePostUncrdCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.uncrd.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.uncrd.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.uncrd.certificate.post>[0]
      options?: Parameters<typeof client.uncrd.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUncrdCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.uncrd.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.uncrd.certificate.post>[0]
        options?: Parameters<typeof client.uncrd.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.uncrd.certificate.post>[0]
            options?: Parameters<typeof client.uncrd.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.uncrd.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
