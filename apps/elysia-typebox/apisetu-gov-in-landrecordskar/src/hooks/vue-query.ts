import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCncerKey() {
  return ['cncer'] as const
}

export function getMutanKey() {
  return ['mutan'] as const
}

export function getPostCncerCertificateMutationKey() {
  return ['cncer', '/cncer/certificate', 'POST'] as const
}

export function getPostCncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cncer.certificate.post>[0]
      options?: Parameters<typeof client.cncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cncer.certificate.post>[0]
            options?: Parameters<typeof client.cncer.certificate.post>[1]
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
  const mutationDefaults = getPostCncerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMutanCertificateMutationKey() {
  return ['mutan', '/mutan/certificate', 'POST'] as const
}

export function getPostMutanCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mutan.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mutan.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mutan.certificate.post>[0]
      options?: Parameters<typeof client.mutan.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMutanCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mutan.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMutanCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mutan.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutan.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mutan.certificate.post>[0]
            options?: Parameters<typeof client.mutan.certificate.post>[1]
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
  const mutationDefaults = getPostMutanCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
