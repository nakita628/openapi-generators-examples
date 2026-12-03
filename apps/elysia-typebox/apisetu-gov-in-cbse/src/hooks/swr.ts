import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHpcerKey() {
  return ['hpcer'] as const
}

export function getHscerKey() {
  return ['hscer'] as const
}

export function getHsmgrKey() {
  return ['hsmgr'] as const
}

export function getNchscKey() {
  return ['nchsc'] as const
}

export function getNctscKey() {
  return ['nctsc'] as const
}

export function getNsescKey() {
  return ['nsesc'] as const
}

export function getNstscKey() {
  return ['nstsc'] as const
}

export function getNtltrKey() {
  return ['ntltr'] as const
}

export function getNtmksKey() {
  return ['ntmks'] as const
}

export function getSkhscKey() {
  return ['skhsc'] as const
}

export function getSktscKey() {
  return ['sktsc'] as const
}

export function getSpcerKey() {
  return ['spcer'] as const
}

export function getSscerKey() {
  return ['sscer'] as const
}

export function getSsmgrKey() {
  return ['ssmgr'] as const
}

export function getTetcrKey() {
  return ['tetcr'] as const
}

export function getTetmsKey() {
  return ['tetms'] as const
}

export function getPostHpcerCertificateKey() {
  return ['hpcer', '/hpcer/certificate', 'POST'] as const
}

export function usePostHpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hpcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hpcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hpcer.certificate.post>[0]
      options?: Parameters<typeof client.hpcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHpcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hpcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hpcer.certificate.post>[0]
        options?: Parameters<typeof client.hpcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hpcer.certificate.post>[0]
            options?: Parameters<typeof client.hpcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hpcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHscerCertificateKey() {
  return ['hscer', '/hscer/certificate', 'POST'] as const
}

export function usePostHscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hscer.certificate.post>[0]
      options?: Parameters<typeof client.hscer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHscerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hscer.certificate.post>[0]
        options?: Parameters<typeof client.hscer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hscer.certificate.post>[0]
            options?: Parameters<typeof client.hscer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hscer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHsmgrCertificateKey() {
  return ['hsmgr', '/hsmgr/certificate', 'POST'] as const
}

export function usePostHsmgrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hsmgr.certificate.post>[0]
      options?: Parameters<typeof client.hsmgr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHsmgrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hsmgr.certificate.post>[0]
        options?: Parameters<typeof client.hsmgr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hsmgr.certificate.post>[0]
            options?: Parameters<typeof client.hsmgr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hsmgr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNchscCertificateKey() {
  return ['nchsc', '/nchsc/certificate', 'POST'] as const
}

export function usePostNchscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nchsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nchsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nchsc.certificate.post>[0]
      options?: Parameters<typeof client.nchsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNchscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nchsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nchsc.certificate.post>[0]
        options?: Parameters<typeof client.nchsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nchsc.certificate.post>[0]
            options?: Parameters<typeof client.nchsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nchsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNctscCertificateKey() {
  return ['nctsc', '/nctsc/certificate', 'POST'] as const
}

export function usePostNctscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nctsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nctsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nctsc.certificate.post>[0]
      options?: Parameters<typeof client.nctsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNctscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nctsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nctsc.certificate.post>[0]
        options?: Parameters<typeof client.nctsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nctsc.certificate.post>[0]
            options?: Parameters<typeof client.nctsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nctsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNsescCertificateKey() {
  return ['nsesc', '/nsesc/certificate', 'POST'] as const
}

export function usePostNsescCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nsesc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nsesc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nsesc.certificate.post>[0]
      options?: Parameters<typeof client.nsesc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNsescCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nsesc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nsesc.certificate.post>[0]
        options?: Parameters<typeof client.nsesc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nsesc.certificate.post>[0]
            options?: Parameters<typeof client.nsesc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nsesc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNstscCertificateKey() {
  return ['nstsc', '/nstsc/certificate', 'POST'] as const
}

export function usePostNstscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nstsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nstsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nstsc.certificate.post>[0]
      options?: Parameters<typeof client.nstsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNstscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nstsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nstsc.certificate.post>[0]
        options?: Parameters<typeof client.nstsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nstsc.certificate.post>[0]
            options?: Parameters<typeof client.nstsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nstsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNtltrCertificateKey() {
  return ['ntltr', '/ntltr/certificate', 'POST'] as const
}

export function usePostNtltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ntltr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntltr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntltr.certificate.post>[0]
      options?: Parameters<typeof client.ntltr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtltrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntltr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntltr.certificate.post>[0]
        options?: Parameters<typeof client.ntltr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntltr.certificate.post>[0]
            options?: Parameters<typeof client.ntltr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntltr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNtmksCertificateKey() {
  return ['ntmks', '/ntmks/certificate', 'POST'] as const
}

export function usePostNtmksCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ntmks.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ntmks.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ntmks.certificate.post>[0]
      options?: Parameters<typeof client.ntmks.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNtmksCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ntmks.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ntmks.certificate.post>[0]
        options?: Parameters<typeof client.ntmks.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ntmks.certificate.post>[0]
            options?: Parameters<typeof client.ntmks.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ntmks.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSkhscCertificateKey() {
  return ['skhsc', '/skhsc/certificate', 'POST'] as const
}

export function usePostSkhscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skhsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.skhsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.skhsc.certificate.post>[0]
      options?: Parameters<typeof client.skhsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkhscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.skhsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.skhsc.certificate.post>[0]
        options?: Parameters<typeof client.skhsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.skhsc.certificate.post>[0]
            options?: Parameters<typeof client.skhsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.skhsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSktscCertificateKey() {
  return ['sktsc', '/sktsc/certificate', 'POST'] as const
}

export function usePostSktscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sktsc.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sktsc.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sktsc.certificate.post>[0]
      options?: Parameters<typeof client.sktsc.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSktscCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sktsc.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sktsc.certificate.post>[0]
        options?: Parameters<typeof client.sktsc.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sktsc.certificate.post>[0]
            options?: Parameters<typeof client.sktsc.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sktsc.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpcerCertificateKey() {
  return ['spcer', '/spcer/certificate', 'POST'] as const
}

export function usePostSpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.spcer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.spcer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.spcer.certificate.post>[0]
      options?: Parameters<typeof client.spcer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpcerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.spcer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.spcer.certificate.post>[0]
        options?: Parameters<typeof client.spcer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.spcer.certificate.post>[0]
            options?: Parameters<typeof client.spcer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.spcer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSscerCertificateKey() {
  return ['sscer', '/sscer/certificate', 'POST'] as const
}

export function usePostSscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sscer.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sscer.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sscer.certificate.post>[0]
      options?: Parameters<typeof client.sscer.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSscerCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sscer.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sscer.certificate.post>[0]
        options?: Parameters<typeof client.sscer.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sscer.certificate.post>[0]
            options?: Parameters<typeof client.sscer.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sscer.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSsmgrCertificateKey() {
  return ['ssmgr', '/ssmgr/certificate', 'POST'] as const
}

export function usePostSsmgrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ssmgr.certificate.post>[0]
      options?: Parameters<typeof client.ssmgr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSsmgrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ssmgr.certificate.post>[0]
        options?: Parameters<typeof client.ssmgr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ssmgr.certificate.post>[0]
            options?: Parameters<typeof client.ssmgr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ssmgr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTetcrCertificateKey() {
  return ['tetcr', '/tetcr/certificate', 'POST'] as const
}

export function usePostTetcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tetcr.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tetcr.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tetcr.certificate.post>[0]
      options?: Parameters<typeof client.tetcr.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTetcrCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tetcr.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tetcr.certificate.post>[0]
        options?: Parameters<typeof client.tetcr.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tetcr.certificate.post>[0]
            options?: Parameters<typeof client.tetcr.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tetcr.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTetmsCertificateKey() {
  return ['tetms', '/tetms/certificate', 'POST'] as const
}

export function usePostTetmsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tetms.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tetms.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tetms.certificate.post>[0]
      options?: Parameters<typeof client.tetms.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTetmsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tetms.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tetms.certificate.post>[0]
        options?: Parameters<typeof client.tetms.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tetms.certificate.post>[0]
            options?: Parameters<typeof client.tetms.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tetms.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
