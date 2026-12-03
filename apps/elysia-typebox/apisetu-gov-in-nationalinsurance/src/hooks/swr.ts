import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCripcKey() {
  return ['cripc'] as const
}

export function getCvipcKey() {
  return ['cvipc'] as const
}

export function getEgipcKey() {
  return ['egipc'] as const
}

export function getGicerKey() {
  return ['gicer'] as const
}

export function getHlipcKey() {
  return ['hlipc'] as const
}

export function getHmipcKey() {
  return ['hmipc'] as const
}

export function getMiipcKey() {
  return ['miipc'] as const
}

export function getMripcKey() {
  return ['mripc'] as const
}

export function getPripcKey() {
  return ['pripc'] as const
}

export function getTwipcKey() {
  return ['twipc'] as const
}

export function getPostCripcCertificateKey() {
  return ['cripc', '/cripc/certificate', 'POST'] as const
}

export function usePostCripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cripc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cripc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cripc.certificate.post>[0]
      options?: Parameters<typeof client.cripc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCripcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cripc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cripc.certificate.post>[0]
        options?: Parameters<typeof client.cripc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cripc.certificate.post>[0]
            options?: Parameters<typeof client.cripc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cripc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCvipcCertificateKey() {
  return ['cvipc', '/cvipc/certificate', 'POST'] as const
}

export function usePostCvipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cvipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cvipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cvipc.certificate.post>[0]
      options?: Parameters<typeof client.cvipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCvipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cvipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cvipc.certificate.post>[0]
        options?: Parameters<typeof client.cvipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cvipc.certificate.post>[0]
            options?: Parameters<typeof client.cvipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cvipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEgipcCertificateKey() {
  return ['egipc', '/egipc/certificate', 'POST'] as const
}

export function usePostEgipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.egipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.egipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.egipc.certificate.post>[0]
      options?: Parameters<typeof client.egipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEgipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.egipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.egipc.certificate.post>[0]
        options?: Parameters<typeof client.egipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.egipc.certificate.post>[0]
            options?: Parameters<typeof client.egipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.egipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGicerCertificateKey() {
  return ['gicer', '/gicer/certificate', 'POST'] as const
}

export function usePostGicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.gicer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gicer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gicer.certificate.post>[0]
      options?: Parameters<typeof client.gicer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGicerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gicer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gicer.certificate.post>[0]
        options?: Parameters<typeof client.gicer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gicer.certificate.post>[0]
            options?: Parameters<typeof client.gicer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gicer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHlipcCertificateKey() {
  return ['hlipc', '/hlipc/certificate', 'POST'] as const
}

export function usePostHlipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hlipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hlipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hlipc.certificate.post>[0]
      options?: Parameters<typeof client.hlipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHlipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hlipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hlipc.certificate.post>[0]
        options?: Parameters<typeof client.hlipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hlipc.certificate.post>[0]
            options?: Parameters<typeof client.hlipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hlipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHmipcCertificateKey() {
  return ['hmipc', '/hmipc/certificate', 'POST'] as const
}

export function usePostHmipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hmipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hmipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hmipc.certificate.post>[0]
      options?: Parameters<typeof client.hmipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHmipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hmipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hmipc.certificate.post>[0]
        options?: Parameters<typeof client.hmipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hmipc.certificate.post>[0]
            options?: Parameters<typeof client.hmipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hmipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMiipcCertificateKey() {
  return ['miipc', '/miipc/certificate', 'POST'] as const
}

export function usePostMiipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.miipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.miipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.miipc.certificate.post>[0]
      options?: Parameters<typeof client.miipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMiipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.miipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.miipc.certificate.post>[0]
        options?: Parameters<typeof client.miipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.miipc.certificate.post>[0]
            options?: Parameters<typeof client.miipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.miipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMripcCertificateKey() {
  return ['mripc', '/mripc/certificate', 'POST'] as const
}

export function usePostMripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mripc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mripc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mripc.certificate.post>[0]
      options?: Parameters<typeof client.mripc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMripcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mripc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mripc.certificate.post>[0]
        options?: Parameters<typeof client.mripc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mripc.certificate.post>[0]
            options?: Parameters<typeof client.mripc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mripc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPripcCertificateKey() {
  return ['pripc', '/pripc/certificate', 'POST'] as const
}

export function usePostPripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pripc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pripc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pripc.certificate.post>[0]
      options?: Parameters<typeof client.pripc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPripcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pripc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pripc.certificate.post>[0]
        options?: Parameters<typeof client.pripc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pripc.certificate.post>[0]
            options?: Parameters<typeof client.pripc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pripc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTwipcCertificateKey() {
  return ['twipc', '/twipc/certificate', 'POST'] as const
}

export function usePostTwipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.twipc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.twipc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.twipc.certificate.post>[0]
      options?: Parameters<typeof client.twipc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTwipcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.twipc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.twipc.certificate.post>[0]
        options?: Parameters<typeof client.twipc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.twipc.certificate.post>[0]
            options?: Parameters<typeof client.twipc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.twipc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
