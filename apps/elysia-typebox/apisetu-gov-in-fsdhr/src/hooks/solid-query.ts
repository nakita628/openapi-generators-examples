import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getRatcrKey() {
  return ['ratcr'] as const
}

export function getPostRatcrCertificateMutationKey() {
  return ['ratcr', '/ratcr/certificate', 'POST'] as const
}

export function getPostRatcrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ratcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ratcr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ratcr.certificate.post>[0]
      options?: Parameters<typeof client.ratcr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRatcrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ratcr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRatcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ratcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ratcr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ratcr.certificate.post>[0]
            options?: Parameters<typeof client.ratcr.certificate.post>[1]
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
    const mutationDefaults = getPostRatcrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
