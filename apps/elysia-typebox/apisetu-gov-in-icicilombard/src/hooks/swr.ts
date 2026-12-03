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

export function getHlipcKey() {
  return ['hlipc'] as const
}

export function getHmipcKey() {
  return ['hmipc'] as const
}

export function getMiipcKey() {
  return ['miipc'] as const
}

export function getTripcKey() {
  return ['tripc'] as const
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

export function getPostTripcCertificateKey() {
  return ['tripc', '/tripc/certificate', 'POST'] as const
}

export function usePostTripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tripc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tripc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tripc.certificate.post>[0]
      options?: Parameters<typeof client.tripc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTripcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tripc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tripc.certificate.post>[0]
        options?: Parameters<typeof client.tripc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tripc.certificate.post>[0]
            options?: Parameters<typeof client.tripc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tripc.certificate.post(arg.body, arg.options)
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
