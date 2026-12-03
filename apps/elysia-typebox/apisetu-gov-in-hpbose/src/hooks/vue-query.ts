import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getHvcerKey() {
  return ['hvcer'] as const
}

export function getSvcerKey() {
  return ['svcer'] as const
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

export function usePostHvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHvcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.svcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSvcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
