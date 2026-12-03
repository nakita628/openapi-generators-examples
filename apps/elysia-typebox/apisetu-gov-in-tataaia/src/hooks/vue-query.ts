import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getLicerKey() {
  return ['licer'] as const
}

export function getPrcptKey() {
  return ['prcpt'] as const
}

export function getPostLicerCertificateMutationKey() {
  return ['licer', '/licer/certificate', 'POST'] as const
}

export function getPostLicerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.licer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.licer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.licer.certificate.post>[0]
      options?: Parameters<typeof client.licer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.licer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.licer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.licer.certificate.post>[0]
            options?: Parameters<typeof client.licer.certificate.post>[1]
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
  const mutationDefaults = getPostLicerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPrcptCertificateMutationKey() {
  return ['prcpt', '/prcpt/certificate', 'POST'] as const
}

export function getPostPrcptCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prcpt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prcpt.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prcpt.certificate.post>[0]
      options?: Parameters<typeof client.prcpt.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrcptCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prcpt.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrcptCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.prcpt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.prcpt.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.prcpt.certificate.post>[0]
            options?: Parameters<typeof client.prcpt.certificate.post>[1]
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
  const mutationDefaults = getPostPrcptCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
