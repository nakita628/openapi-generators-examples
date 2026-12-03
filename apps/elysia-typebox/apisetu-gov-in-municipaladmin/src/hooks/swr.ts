import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getKecerKey() {
  return ['kecer'] as const
}

export function getTapcnKey() {
  return ['tapcn'] as const
}

export function getTdlcsKey() {
  return ['tdlcs'] as const
}

export function getUgdcnKey() {
  return ['ugdcn'] as const
}

export function getPostKecerCertificateKey() {
  return ['kecer', '/kecer/certificate', 'POST'] as const
}

export function usePostKecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.kecer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kecer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.kecer.certificate.post>[0]
      options?: Parameters<typeof client.kecer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKecerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kecer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.kecer.certificate.post>[0]
        options?: Parameters<typeof client.kecer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.kecer.certificate.post>[0]
            options?: Parameters<typeof client.kecer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kecer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTapcnCertificateKey() {
  return ['tapcn', '/tapcn/certificate', 'POST'] as const
}

export function usePostTapcnCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tapcn.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tapcn.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tapcn.certificate.post>[0]
      options?: Parameters<typeof client.tapcn.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTapcnCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tapcn.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tapcn.certificate.post>[0]
        options?: Parameters<typeof client.tapcn.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tapcn.certificate.post>[0]
            options?: Parameters<typeof client.tapcn.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tapcn.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTdlcsCertificateKey() {
  return ['tdlcs', '/tdlcs/certificate', 'POST'] as const
}

export function usePostTdlcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tdlcs.certificate.post>[0]
      options?: Parameters<typeof client.tdlcs.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTdlcsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tdlcs.certificate.post>[0]
        options?: Parameters<typeof client.tdlcs.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tdlcs.certificate.post>[0]
            options?: Parameters<typeof client.tdlcs.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tdlcs.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUgdcnCertificateKey() {
  return ['ugdcn', '/ugdcn/certificate', 'POST'] as const
}

export function usePostUgdcnCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ugdcn.certificate.post>[0]
      options?: Parameters<typeof client.ugdcn.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUgdcnCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ugdcn.certificate.post>[0]
        options?: Parameters<typeof client.ugdcn.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ugdcn.certificate.post>[0]
            options?: Parameters<typeof client.ugdcn.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ugdcn.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
