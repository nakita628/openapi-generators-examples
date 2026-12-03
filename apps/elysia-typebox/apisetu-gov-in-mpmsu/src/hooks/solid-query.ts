import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getMicerKey() {
  return ['micer'] as const
}

export function getPvcerKey() {
  return ['pvcer'] as const
}

export function getPostMicerCertificateMutationKey() {
  return ['micer', '/micer/certificate', 'POST'] as const
}

export function getPostMicerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.micer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.micer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.micer.certificate.post>[0]
      options?: Parameters<typeof client.micer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMicerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.micer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.micer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.micer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.micer.certificate.post>[0]
            options?: Parameters<typeof client.micer.certificate.post>[1]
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
    const mutationDefaults = getPostMicerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPvcerCertificateMutationKey() {
  return ['pvcer', '/pvcer/certificate', 'POST'] as const
}

export function getPostPvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pvcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pvcer.certificate.post>[0]
      options?: Parameters<typeof client.pvcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pvcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pvcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pvcer.certificate.post>[0]
            options?: Parameters<typeof client.pvcer.certificate.post>[1]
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
    const mutationDefaults = getPostPvcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
