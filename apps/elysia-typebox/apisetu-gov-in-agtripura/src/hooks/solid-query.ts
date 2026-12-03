import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPecerKey() {
  return ['pecer'] as const
}

export function getPrfndKey() {
  return ['prfnd'] as const
}

export function getPostPecerCertificateMutationKey() {
  return ['pecer', '/pecer/certificate', 'POST'] as const
}

export function getPostPecerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pecer.certificate.post>[0]
      options?: Parameters<typeof client.pecer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPecerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pecer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pecer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pecer.certificate.post>[0]
            options?: Parameters<typeof client.pecer.certificate.post>[1]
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
    const mutationDefaults = getPostPecerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPrfndCertificateMutationKey() {
  return ['prfnd', '/prfnd/certificate', 'POST'] as const
}

export function getPostPrfndCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prfnd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prfnd.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prfnd.certificate.post>[0]
      options?: Parameters<typeof client.prfnd.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrfndCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prfnd.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPrfndCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.prfnd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.prfnd.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.prfnd.certificate.post>[0]
            options?: Parameters<typeof client.prfnd.certificate.post>[1]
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
    const mutationDefaults = getPostPrfndCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
