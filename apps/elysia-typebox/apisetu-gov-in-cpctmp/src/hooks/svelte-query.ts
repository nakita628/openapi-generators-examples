import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getSkmstKey() {
  return ['skmst'] as const
}

export function getPostSkmstCertificateMutationKey() {
  return ['skmst', '/skmst/certificate', 'POST'] as const
}

export function getPostSkmstCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skmst.certificate.post>[0]
      options?: Parameters<typeof client.skmst.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkmstCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skmst.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.skmst.certificate.post>[0]
          options?: Parameters<typeof client.skmst.certificate.post>[1]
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
    const mutationDefaults = getPostSkmstCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
