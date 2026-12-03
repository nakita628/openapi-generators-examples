import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostHpcerCertificateMutationKey() {
  return ['hpcer', '/hpcer/certificate', 'POST'] as const
}

export function getPostHpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hpcer.certificate.post>[0]
      options?: Parameters<typeof client.hpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hpcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hpcer.certificate.post>[0]
            options?: Parameters<typeof client.hpcer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostHscerCertificateMutationKey() {
  return ['hscer', '/hscer/certificate', 'POST'] as const
}

export function getPostHscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hscer.certificate.post>[0]
      options?: Parameters<typeof client.hscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hscer.certificate.post>[0]
            options?: Parameters<typeof client.hscer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostHsmgrCertificateMutationKey() {
  return ['hsmgr', '/hsmgr/certificate', 'POST'] as const
}

export function getPostHsmgrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hsmgr.certificate.post>[0]
      options?: Parameters<typeof client.hsmgr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHsmgrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hsmgr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHsmgrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hsmgr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hsmgr.certificate.post>[0]
            options?: Parameters<typeof client.hsmgr.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHsmgrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNchscCertificateMutationKey() {
  return ['nchsc', '/nchsc/certificate', 'POST'] as const
}

export function getPostNchscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nchsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nchsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nchsc.certificate.post>[0]
      options?: Parameters<typeof client.nchsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNchscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nchsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNchscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nchsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nchsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nchsc.certificate.post>[0]
            options?: Parameters<typeof client.nchsc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNchscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNctscCertificateMutationKey() {
  return ['nctsc', '/nctsc/certificate', 'POST'] as const
}

export function getPostNctscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nctsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nctsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nctsc.certificate.post>[0]
      options?: Parameters<typeof client.nctsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNctscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nctsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNctscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nctsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nctsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nctsc.certificate.post>[0]
            options?: Parameters<typeof client.nctsc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNctscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNsescCertificateMutationKey() {
  return ['nsesc', '/nsesc/certificate', 'POST'] as const
}

export function getPostNsescCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nsesc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nsesc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nsesc.certificate.post>[0]
      options?: Parameters<typeof client.nsesc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNsescCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nsesc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNsescCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nsesc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nsesc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nsesc.certificate.post>[0]
            options?: Parameters<typeof client.nsesc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNsescCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNstscCertificateMutationKey() {
  return ['nstsc', '/nstsc/certificate', 'POST'] as const
}

export function getPostNstscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nstsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nstsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nstsc.certificate.post>[0]
      options?: Parameters<typeof client.nstsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNstscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nstsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNstscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nstsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nstsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nstsc.certificate.post>[0]
            options?: Parameters<typeof client.nstsc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNstscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNtltrCertificateMutationKey() {
  return ['ntltr', '/ntltr/certificate', 'POST'] as const
}

export function getPostNtltrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntltr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntltr.certificate.post>[0]
      options?: Parameters<typeof client.ntltr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtltrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntltr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNtltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ntltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ntltr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ntltr.certificate.post>[0]
            options?: Parameters<typeof client.ntltr.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNtltrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNtmksCertificateMutationKey() {
  return ['ntmks', '/ntmks/certificate', 'POST'] as const
}

export function getPostNtmksCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntmks.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntmks.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntmks.certificate.post>[0]
      options?: Parameters<typeof client.ntmks.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtmksCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntmks.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNtmksCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ntmks.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ntmks.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ntmks.certificate.post>[0]
            options?: Parameters<typeof client.ntmks.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNtmksCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSkhscCertificateMutationKey() {
  return ['skhsc', '/skhsc/certificate', 'POST'] as const
}

export function getPostSkhscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skhsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skhsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skhsc.certificate.post>[0]
      options?: Parameters<typeof client.skhsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkhscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skhsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkhscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skhsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.skhsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.skhsc.certificate.post>[0]
            options?: Parameters<typeof client.skhsc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSkhscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSktscCertificateMutationKey() {
  return ['sktsc', '/sktsc/certificate', 'POST'] as const
}

export function getPostSktscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sktsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sktsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sktsc.certificate.post>[0]
      options?: Parameters<typeof client.sktsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSktscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sktsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSktscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sktsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sktsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sktsc.certificate.post>[0]
            options?: Parameters<typeof client.sktsc.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSktscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSpcerCertificateMutationKey() {
  return ['spcer', '/spcer/certificate', 'POST'] as const
}

export function getPostSpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spcer.certificate.post>[0]
      options?: Parameters<typeof client.spcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.spcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.spcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.spcer.certificate.post>[0]
            options?: Parameters<typeof client.spcer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSscerCertificateMutationKey() {
  return ['sscer', '/sscer/certificate', 'POST'] as const
}

export function getPostSscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sscer.certificate.post>[0]
      options?: Parameters<typeof client.sscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sscer.certificate.post>[0]
            options?: Parameters<typeof client.sscer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSsmgrCertificateMutationKey() {
  return ['ssmgr', '/ssmgr/certificate', 'POST'] as const
}

export function getPostSsmgrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ssmgr.certificate.post>[0]
      options?: Parameters<typeof client.ssmgr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsmgrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ssmgr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSsmgrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ssmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ssmgr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ssmgr.certificate.post>[0]
            options?: Parameters<typeof client.ssmgr.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSsmgrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTetcrCertificateMutationKey() {
  return ['tetcr', '/tetcr/certificate', 'POST'] as const
}

export function getPostTetcrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tetcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tetcr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tetcr.certificate.post>[0]
      options?: Parameters<typeof client.tetcr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTetcrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tetcr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTetcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tetcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tetcr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tetcr.certificate.post>[0]
            options?: Parameters<typeof client.tetcr.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTetcrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTetmsCertificateMutationKey() {
  return ['tetms', '/tetms/certificate', 'POST'] as const
}

export function getPostTetmsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tetms.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tetms.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tetms.certificate.post>[0]
      options?: Parameters<typeof client.tetms.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTetmsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tetms.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTetmsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tetms.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tetms.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tetms.certificate.post>[0]
            options?: Parameters<typeof client.tetms.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTetmsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
