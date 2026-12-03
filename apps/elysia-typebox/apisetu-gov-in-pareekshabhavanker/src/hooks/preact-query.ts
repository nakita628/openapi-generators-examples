import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getSslcrKey() {
  return ['sslcr'] as const
}

export function getPostSslcrCertificateMutationKey() {
  return ['sslcr', '/sslcr/certificate', 'POST'] as const
}

export function getPostSslcrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sslcr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sslcr.certificate.post>[0]
      options?: Parameters<typeof client.sslcr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSslcrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sslcr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSslcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sslcr.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sslcr.certificate.post>[0]
          options?: Parameters<typeof client.sslcr.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSslcrCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
