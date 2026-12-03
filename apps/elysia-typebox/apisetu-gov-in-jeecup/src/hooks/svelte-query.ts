import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getAdcrdKey() {
  return ['adcrd'] as const
}

export function getPostAdcrdCertificateMutationKey() {
  return ['adcrd', '/adcrd/certificate', 'POST'] as const
}

export function getPostAdcrdCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.adcrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.adcrd.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.adcrd.certificate.post>[0]
      options?: Parameters<typeof client.adcrd.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdcrdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adcrd.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdcrdCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.adcrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.adcrd.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.adcrd.certificate.post>[0]
          options?: Parameters<typeof client.adcrd.certificate.post>[1]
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
    const mutationDefaults = getPostAdcrdCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
