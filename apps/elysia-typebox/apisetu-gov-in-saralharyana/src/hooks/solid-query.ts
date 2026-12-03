import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getNbcerKey() {
  return ['nbcer'] as const
}

export function getPostNbcerCertificateMutationKey() {
  return ['nbcer', '/nbcer/certificate', 'POST'] as const
}

export function getPostNbcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nbcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nbcer.certificate.post>[0]
      options?: Parameters<typeof client.nbcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNbcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nbcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNbcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nbcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nbcer.certificate.post>[0]
            options?: Parameters<typeof client.nbcer.certificate.post>[1]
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
    const mutationDefaults = getPostNbcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
