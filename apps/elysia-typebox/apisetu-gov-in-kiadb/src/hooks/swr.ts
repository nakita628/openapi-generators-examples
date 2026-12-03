import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAlltrKey() {
  return ['alltr'] as const
}

export function getBknocKey() {
  return ['bknoc'] as const
}

export function getBpcerKey() {
  return ['bpcer'] as const
}

export function getCfltrKey() {
  return ['cfltr'] as const
}

export function getLcsagKey() {
  return ['lcsag'] as const
}

export function getPscerKey() {
  return ['pscer'] as const
}

export function getPsnocKey() {
  return ['psnoc'] as const
}

export function getWtrblKey() {
  return ['wtrbl'] as const
}

export function getPostAlltrCertificateKey() {
  return ['alltr', '/alltr/certificate', 'POST'] as const
}

export function usePostAlltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alltr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alltr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alltr.certificate.post>[0]
      options?: Parameters<typeof client.alltr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlltrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alltr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alltr.certificate.post>[0]
        options?: Parameters<typeof client.alltr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alltr.certificate.post>[0]
            options?: Parameters<typeof client.alltr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alltr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBknocCertificateKey() {
  return ['bknoc', '/bknoc/certificate', 'POST'] as const
}

export function usePostBknocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bknoc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bknoc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bknoc.certificate.post>[0]
      options?: Parameters<typeof client.bknoc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBknocCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bknoc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bknoc.certificate.post>[0]
        options?: Parameters<typeof client.bknoc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bknoc.certificate.post>[0]
            options?: Parameters<typeof client.bknoc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bknoc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBpcerCertificateKey() {
  return ['bpcer', '/bpcer/certificate', 'POST'] as const
}

export function usePostBpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bpcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bpcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bpcer.certificate.post>[0]
      options?: Parameters<typeof client.bpcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBpcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bpcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bpcer.certificate.post>[0]
        options?: Parameters<typeof client.bpcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bpcer.certificate.post>[0]
            options?: Parameters<typeof client.bpcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bpcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCfltrCertificateKey() {
  return ['cfltr', '/cfltr/certificate', 'POST'] as const
}

export function usePostCfltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cfltr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cfltr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cfltr.certificate.post>[0]
      options?: Parameters<typeof client.cfltr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCfltrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cfltr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cfltr.certificate.post>[0]
        options?: Parameters<typeof client.cfltr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cfltr.certificate.post>[0]
            options?: Parameters<typeof client.cfltr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cfltr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLcsagCertificateKey() {
  return ['lcsag', '/lcsag/certificate', 'POST'] as const
}

export function usePostLcsagCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lcsag.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lcsag.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lcsag.certificate.post>[0]
      options?: Parameters<typeof client.lcsag.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLcsagCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lcsag.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lcsag.certificate.post>[0]
        options?: Parameters<typeof client.lcsag.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lcsag.certificate.post>[0]
            options?: Parameters<typeof client.lcsag.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lcsag.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPscerCertificateKey() {
  return ['pscer', '/pscer/certificate', 'POST'] as const
}

export function usePostPscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pscer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pscer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pscer.certificate.post>[0]
      options?: Parameters<typeof client.pscer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPscerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pscer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pscer.certificate.post>[0]
        options?: Parameters<typeof client.pscer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pscer.certificate.post>[0]
            options?: Parameters<typeof client.pscer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pscer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPsnocCertificateKey() {
  return ['psnoc', '/psnoc/certificate', 'POST'] as const
}

export function usePostPsnocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.psnoc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.psnoc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.psnoc.certificate.post>[0]
      options?: Parameters<typeof client.psnoc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPsnocCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.psnoc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.psnoc.certificate.post>[0]
        options?: Parameters<typeof client.psnoc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.psnoc.certificate.post>[0]
            options?: Parameters<typeof client.psnoc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.psnoc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWtrblCertificateKey() {
  return ['wtrbl', '/wtrbl/certificate', 'POST'] as const
}

export function usePostWtrblCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wtrbl.certificate.post>[0]
      options?: Parameters<typeof client.wtrbl.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWtrblCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wtrbl.certificate.post>[0]
        options?: Parameters<typeof client.wtrbl.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wtrbl.certificate.post>[0]
            options?: Parameters<typeof client.wtrbl.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wtrbl.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
