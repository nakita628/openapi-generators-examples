import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getNdcerKey() {
  return ['ndcer'] as const
}

export function getPostNdcerCertificateMutationKey() {
  return ['ndcer', '/ndcer/certificate', 'POST'] as const
}

export function getPostNdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ndcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ndcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ndcer.certificate.post>[0]
      options?: Parameters<typeof client.ndcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ndcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ndcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ndcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ndcer.certificate.post>[0]
          options?: Parameters<typeof client.ndcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNdcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
