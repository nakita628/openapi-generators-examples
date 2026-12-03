import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getIlpmtKey() {
  return ['ilpmt'] as const
}

export function getPostIlpmtCertificateMutationKey() {
  return ['ilpmt', '/ilpmt/certificate', 'POST'] as const
}

export function getPostIlpmtCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ilpmt.certificate.post>[0]
      options?: Parameters<typeof client.ilpmt.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIlpmtCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ilpmt.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIlpmtCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ilpmt.certificate.post>[0]
          options?: Parameters<typeof client.ilpmt.certificate.post>[1]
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
    const mutationDefaults = getPostIlpmtCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
