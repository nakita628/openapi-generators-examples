import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCripcKey() {
  return ['cripc'] as const
}

export function getHlipcKey() {
  return ['hlipc'] as const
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
