import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBtcerKey() {
  return ['btcer'] as const
}

export function getDtcerKey() {
  return ['dtcer'] as const
}

export function getPostBtcerCertificateMutationKey() {
  return ['btcer', '/btcer/certificate', 'POST'] as const
}

export function getPostBtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.btcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.btcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.btcer.certificate.post>[0]
      options?: Parameters<typeof client.btcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.btcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.btcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.btcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.btcer.certificate.post>[0]
            options?: Parameters<typeof client.btcer.certificate.post>[1]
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
    const mutationDefaults = getPostBtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDtcerCertificateMutationKey() {
  return ['dtcer', '/dtcer/certificate', 'POST'] as const
}

export function getPostDtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dtcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dtcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dtcer.certificate.post>[0]
      options?: Parameters<typeof client.dtcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dtcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dtcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dtcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dtcer.certificate.post>[0]
            options?: Parameters<typeof client.dtcer.certificate.post>[1]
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
    const mutationDefaults = getPostDtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
