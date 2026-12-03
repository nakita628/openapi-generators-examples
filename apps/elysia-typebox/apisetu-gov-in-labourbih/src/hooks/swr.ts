import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAlimwKey() {
  return ['alimw'] as const
}

export function getAlsblKey() {
  return ['alsbl'] as const
}

export function getAlsfcKey() {
  return ['alsfc'] as const
}

export function getApptuKey() {
  return ['apptu'] as const
}

export function getClcerKey() {
  return ['clcer'] as const
}

export function getNooclKey() {
  return ['noocl'] as const
}

export function getSrcerKey() {
  return ['srcer'] as const
}

export function getPostAlimwCertificateKey() {
  return ['alimw', '/alimw/certificate', 'POST'] as const
}

export function usePostAlimwCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alimw.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alimw.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alimw.certificate.post>[0]
      options?: Parameters<typeof client.alimw.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlimwCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alimw.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alimw.certificate.post>[0]
        options?: Parameters<typeof client.alimw.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alimw.certificate.post>[0]
            options?: Parameters<typeof client.alimw.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alimw.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlsblCertificateKey() {
  return ['alsbl', '/alsbl/certificate', 'POST'] as const
}

export function usePostAlsblCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alsbl.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alsbl.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alsbl.certificate.post>[0]
      options?: Parameters<typeof client.alsbl.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlsblCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alsbl.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alsbl.certificate.post>[0]
        options?: Parameters<typeof client.alsbl.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alsbl.certificate.post>[0]
            options?: Parameters<typeof client.alsbl.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alsbl.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlsfcCertificateKey() {
  return ['alsfc', '/alsfc/certificate', 'POST'] as const
}

export function usePostAlsfcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alsfc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alsfc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alsfc.certificate.post>[0]
      options?: Parameters<typeof client.alsfc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlsfcCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alsfc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alsfc.certificate.post>[0]
        options?: Parameters<typeof client.alsfc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alsfc.certificate.post>[0]
            options?: Parameters<typeof client.alsfc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alsfc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApptuCertificateKey() {
  return ['apptu', '/apptu/certificate', 'POST'] as const
}

export function usePostApptuCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.apptu.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.apptu.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.apptu.certificate.post>[0]
      options?: Parameters<typeof client.apptu.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApptuCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.apptu.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.apptu.certificate.post>[0]
        options?: Parameters<typeof client.apptu.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.apptu.certificate.post>[0]
            options?: Parameters<typeof client.apptu.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apptu.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClcerCertificateKey() {
  return ['clcer', '/clcer/certificate', 'POST'] as const
}

export function usePostClcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.clcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.clcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.clcer.certificate.post>[0]
      options?: Parameters<typeof client.clcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.clcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.clcer.certificate.post>[0]
        options?: Parameters<typeof client.clcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.clcer.certificate.post>[0]
            options?: Parameters<typeof client.clcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.clcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNooclCertificateKey() {
  return ['noocl', '/noocl/certificate', 'POST'] as const
}

export function usePostNooclCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.noocl.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.noocl.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.noocl.certificate.post>[0]
      options?: Parameters<typeof client.noocl.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNooclCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.noocl.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.noocl.certificate.post>[0]
        options?: Parameters<typeof client.noocl.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.noocl.certificate.post>[0]
            options?: Parameters<typeof client.noocl.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.noocl.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSrcerCertificateKey() {
  return ['srcer', '/srcer/certificate', 'POST'] as const
}

export function usePostSrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.srcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.srcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.srcer.certificate.post>[0]
      options?: Parameters<typeof client.srcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSrcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.srcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.srcer.certificate.post>[0]
        options?: Parameters<typeof client.srcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.srcer.certificate.post>[0]
            options?: Parameters<typeof client.srcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.srcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
