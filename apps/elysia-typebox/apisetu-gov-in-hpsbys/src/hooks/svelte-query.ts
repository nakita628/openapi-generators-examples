import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getRsbycKey() {
  return ['rsbyc'] as const
}

export function getPostRsbycCertificateMutationKey() {
  return ['rsbyc', '/rsbyc/certificate', 'POST'] as const
}

export function getPostRsbycCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rsbyc.certificate.post>[0]
      options?: Parameters<typeof client.rsbyc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRsbycCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rsbyc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRsbycCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rsbyc.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rsbyc.certificate.post>[0]
          options?: Parameters<typeof client.rsbyc.certificate.post>[1]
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
    const mutationDefaults = getPostRsbycCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
