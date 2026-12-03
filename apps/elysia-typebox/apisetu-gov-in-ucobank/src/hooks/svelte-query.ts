import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getTdcerKey() {
  return ['tdcer'] as const
}

export function getPostTdcerCertificateMutationKey() {
  return ['tdcer', '/tdcer/certificate', 'POST'] as const
}

export function getPostTdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tdcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tdcer.certificate.post>[0]
      options?: Parameters<typeof client.tdcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tdcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tdcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tdcer.certificate.post>[0]
          options?: Parameters<typeof client.tdcer.certificate.post>[1]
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
    const mutationDefaults = getPostTdcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
