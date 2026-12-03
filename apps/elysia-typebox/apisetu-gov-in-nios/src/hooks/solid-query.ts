import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getHscerKey() {
  return ['hscer'] as const
}

export function getHsmgrKey() {
  return ['hsmgr'] as const
}

export function getHvcerKey() {
  return ['hvcer'] as const
}

export function getSscerKey() {
  return ['sscer'] as const
}

export function getSsmgrKey() {
  return ['ssmgr'] as const
}

export function getSvcerKey() {
  return ['svcer'] as const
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

export function getPostHvcerCertificateMutationKey() {
  return ['hvcer', '/hvcer/certificate', 'POST'] as const
}

export function getPostHvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hvcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hvcer.certificate.post>[0]
      options?: Parameters<typeof client.hvcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hvcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hvcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hvcer.certificate.post>[0]
            options?: Parameters<typeof client.hvcer.certificate.post>[1]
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
    const mutationDefaults = getPostHvcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostSvcerCertificateMutationKey() {
  return ['svcer', '/svcer/certificate', 'POST'] as const
}

export function getPostSvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.svcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.svcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.svcer.certificate.post>[0]
      options?: Parameters<typeof client.svcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.svcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.svcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.svcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.svcer.certificate.post>[0]
            options?: Parameters<typeof client.svcer.certificate.post>[1]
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
    const mutationDefaults = getPostSvcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
