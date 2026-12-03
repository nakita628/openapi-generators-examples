import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getErcerKey() {
  return ['ercer'] as const
}

export function getPfdawKey() {
  return ['pfdaw'] as const
}

export function getTpcerKey() {
  return ['tpcer'] as const
}

export function getPostErcerCertificateMutationKey() {
  return ['ercer', '/ercer/certificate', 'POST'] as const
}

export function getPostErcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ercer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ercer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ercer.certificate.post>[0]
      options?: Parameters<typeof client.ercer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostErcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ercer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostErcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ercer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ercer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ercer.certificate.post>[0]
            options?: Parameters<typeof client.ercer.certificate.post>[1]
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
    const mutationDefaults = getPostErcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPfdawCertificateMutationKey() {
  return ['pfdaw', '/pfdaw/certificate', 'POST'] as const
}

export function getPostPfdawCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pfdaw.certificate.post>[0]
      options?: Parameters<typeof client.pfdaw.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPfdawCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pfdaw.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPfdawCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pfdaw.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pfdaw.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pfdaw.certificate.post>[0]
            options?: Parameters<typeof client.pfdaw.certificate.post>[1]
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
    const mutationDefaults = getPostPfdawCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTpcerCertificateMutationKey() {
  return ['tpcer', '/tpcer/certificate', 'POST'] as const
}

export function getPostTpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tpcer.certificate.post>[0]
      options?: Parameters<typeof client.tpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tpcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tpcer.certificate.post>[0]
            options?: Parameters<typeof client.tpcer.certificate.post>[1]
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
    const mutationDefaults = getPostTpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
