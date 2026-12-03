import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCocerKey() {
  return ['cocer'] as const
}

export function getRfcerKey() {
  return ['rfcer'] as const
}

export function getPostCocerCertificateMutationKey() {
  return ['cocer', '/cocer/certificate', 'POST'] as const
}

export function getPostCocerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cocer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cocer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cocer.certificate.post>[0]
      options?: Parameters<typeof client.cocer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCocerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cocer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCocerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cocer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cocer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cocer.certificate.post>[0]
            options?: Parameters<typeof client.cocer.certificate.post>[1]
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
    const mutationDefaults = getPostCocerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRfcerCertificateMutationKey() {
  return ['rfcer', '/rfcer/certificate', 'POST'] as const
}

export function getPostRfcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rfcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rfcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rfcer.certificate.post>[0]
      options?: Parameters<typeof client.rfcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRfcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rfcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRfcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rfcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rfcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rfcer.certificate.post>[0]
            options?: Parameters<typeof client.rfcer.certificate.post>[1]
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
    const mutationDefaults = getPostRfcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
