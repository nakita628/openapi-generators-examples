import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostCocerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cocer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCocerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRfcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rfcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRfcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
