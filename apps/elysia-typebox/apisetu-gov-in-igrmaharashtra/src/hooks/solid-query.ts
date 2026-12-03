import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getLlcerKey() {
  return ['llcer'] as const
}

export function getPostLlcerCertificateMutationKey() {
  return ['llcer', '/llcer/certificate', 'POST'] as const
}

export function getPostLlcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.llcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.llcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.llcer.certificate.post>[0]
      options?: Parameters<typeof client.llcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLlcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.llcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLlcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.llcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.llcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.llcer.certificate.post>[0]
            options?: Parameters<typeof client.llcer.certificate.post>[1]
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
    const mutationDefaults = getPostLlcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
