import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getCvcerKey() {
  return ['cvcer'] as const
}

export function getPostCvcerCertificateMutationKey() {
  return ['cvcer', '/cvcer/certificate', 'POST'] as const
}

export function getPostCvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cvcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cvcer.certificate.post>[0]
      options?: Parameters<typeof client.cvcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cvcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cvcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cvcer.certificate.post>[0]
          options?: Parameters<typeof client.cvcer.certificate.post>[1]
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
    const mutationDefaults = getPostCvcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
