import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEscerKey() {
  return ['escer'] as const
}

export function getSkcerKey() {
  return ['skcer'] as const
}

export function getPostEscerCertificateMutationKey() {
  return ['escer', '/escer/certificate', 'POST'] as const
}

export function getPostEscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.escer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.escer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.escer.certificate.post>[0]
      options?: Parameters<typeof client.escer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.escer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.escer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.escer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.escer.certificate.post>[0]
            options?: Parameters<typeof client.escer.certificate.post>[1]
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
    const mutationDefaults = getPostEscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSkcerCertificateMutationKey() {
  return ['skcer', '/skcer/certificate', 'POST'] as const
}

export function getPostSkcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skcer.certificate.post>[0]
      options?: Parameters<typeof client.skcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.skcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.skcer.certificate.post>[0]
            options?: Parameters<typeof client.skcer.certificate.post>[1]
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
    const mutationDefaults = getPostSkcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
