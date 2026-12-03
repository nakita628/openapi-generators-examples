import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDrvlcKey() {
  return ['drvlc'] as const
}

export function getFitcerKey() {
  return ['fitcer'] as const
}

export function getRvcerKey() {
  return ['rvcer'] as const
}

export function getVhinscKey() {
  return ['vhinsc'] as const
}

export function getVhtaxKey() {
  return ['vhtax'] as const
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

export function getPostFitcerCertificateKey() {
  return ['fitcer', '/fitcer/certificate', 'POST'] as const
}

export function usePostFitcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fitcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fitcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fitcer.certificate.post>[0]
      options?: Parameters<typeof client.fitcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFitcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fitcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fitcer.certificate.post>[0]
        options?: Parameters<typeof client.fitcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fitcer.certificate.post>[0]
            options?: Parameters<typeof client.fitcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fitcer.certificate.post(arg.body, arg.options)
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

export function getPostVhinscCertificateKey() {
  return ['vhinsc', '/vhinsc/certificate', 'POST'] as const
}

export function usePostVhinscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vhinsc.certificate.post>[0]
      options?: Parameters<typeof client.vhinsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVhinscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vhinsc.certificate.post>[0]
        options?: Parameters<typeof client.vhinsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vhinsc.certificate.post>[0]
            options?: Parameters<typeof client.vhinsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vhinsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVhtaxCertificateKey() {
  return ['vhtax', '/vhtax/certificate', 'POST'] as const
}

export function usePostVhtaxCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vhtax.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vhtax.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vhtax.certificate.post>[0]
      options?: Parameters<typeof client.vhtax.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVhtaxCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vhtax.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vhtax.certificate.post>[0]
        options?: Parameters<typeof client.vhtax.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vhtax.certificate.post>[0]
            options?: Parameters<typeof client.vhtax.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vhtax.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
