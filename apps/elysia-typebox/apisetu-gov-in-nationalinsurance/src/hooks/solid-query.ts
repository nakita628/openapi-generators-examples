import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostCripcCertificateMutationKey() {
  return ['cripc', '/cripc/certificate', 'POST'] as const
}

export function getPostCripcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cripc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cripc.certificate.post>[0]
      options?: Parameters<typeof client.cripc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCripcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cripc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cripc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cripc.certificate.post>[0]
            options?: Parameters<typeof client.cripc.certificate.post>[1]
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
    const mutationDefaults = getPostCripcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCvipcCertificateMutationKey() {
  return ['cvipc', '/cvipc/certificate', 'POST'] as const
}

export function getPostCvipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cvipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cvipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cvipc.certificate.post>[0]
      options?: Parameters<typeof client.cvipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCvipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cvipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCvipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cvipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cvipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cvipc.certificate.post>[0]
            options?: Parameters<typeof client.cvipc.certificate.post>[1]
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
    const mutationDefaults = getPostCvipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEgipcCertificateMutationKey() {
  return ['egipc', '/egipc/certificate', 'POST'] as const
}

export function getPostEgipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.egipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.egipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.egipc.certificate.post>[0]
      options?: Parameters<typeof client.egipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEgipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.egipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEgipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.egipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.egipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.egipc.certificate.post>[0]
            options?: Parameters<typeof client.egipc.certificate.post>[1]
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
    const mutationDefaults = getPostEgipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGicerCertificateMutationKey() {
  return ['gicer', '/gicer/certificate', 'POST'] as const
}

export function getPostGicerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gicer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gicer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gicer.certificate.post>[0]
      options?: Parameters<typeof client.gicer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGicerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gicer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.gicer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gicer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gicer.certificate.post>[0]
            options?: Parameters<typeof client.gicer.certificate.post>[1]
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
    const mutationDefaults = getPostGicerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostHlipcCertificateMutationKey() {
  return ['hlipc', '/hlipc/certificate', 'POST'] as const
}

export function getPostHlipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hlipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hlipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hlipc.certificate.post>[0]
      options?: Parameters<typeof client.hlipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHlipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hlipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHlipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hlipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hlipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hlipc.certificate.post>[0]
            options?: Parameters<typeof client.hlipc.certificate.post>[1]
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
    const mutationDefaults = getPostHlipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostHmipcCertificateMutationKey() {
  return ['hmipc', '/hmipc/certificate', 'POST'] as const
}

export function getPostHmipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hmipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hmipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hmipc.certificate.post>[0]
      options?: Parameters<typeof client.hmipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHmipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hmipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHmipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hmipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hmipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hmipc.certificate.post>[0]
            options?: Parameters<typeof client.hmipc.certificate.post>[1]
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
    const mutationDefaults = getPostHmipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMiipcCertificateMutationKey() {
  return ['miipc', '/miipc/certificate', 'POST'] as const
}

export function getPostMiipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.miipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.miipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.miipc.certificate.post>[0]
      options?: Parameters<typeof client.miipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMiipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.miipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMiipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.miipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.miipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.miipc.certificate.post>[0]
            options?: Parameters<typeof client.miipc.certificate.post>[1]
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
    const mutationDefaults = getPostMiipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMripcCertificateMutationKey() {
  return ['mripc', '/mripc/certificate', 'POST'] as const
}

export function getPostMripcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mripc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mripc.certificate.post>[0]
      options?: Parameters<typeof client.mripc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMripcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mripc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mripc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mripc.certificate.post>[0]
            options?: Parameters<typeof client.mripc.certificate.post>[1]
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
    const mutationDefaults = getPostMripcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPripcCertificateMutationKey() {
  return ['pripc', '/pripc/certificate', 'POST'] as const
}

export function getPostPripcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pripc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pripc.certificate.post>[0]
      options?: Parameters<typeof client.pripc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPripcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pripc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pripc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pripc.certificate.post>[0]
            options?: Parameters<typeof client.pripc.certificate.post>[1]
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
    const mutationDefaults = getPostPripcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTwipcCertificateMutationKey() {
  return ['twipc', '/twipc/certificate', 'POST'] as const
}

export function getPostTwipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.twipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.twipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.twipc.certificate.post>[0]
      options?: Parameters<typeof client.twipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTwipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.twipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTwipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.twipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.twipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.twipc.certificate.post>[0]
            options?: Parameters<typeof client.twipc.certificate.post>[1]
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
    const mutationDefaults = getPostTwipcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
