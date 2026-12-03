import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPancrKey() {
  return ['pancr'] as const
}

export function getPostPancrCertificateMutationKey() {
  return ['pancr', '/pancr/certificate', 'POST'] as const
}

export function getPostPancrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pancr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pancr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pancr.certificate.post>[0]
      options?: Parameters<typeof client.pancr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPancrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pancr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPancrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pancr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pancr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pancr.certificate.post>[0]
            options?: Parameters<typeof client.pancr.certificate.post>[1]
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
    const mutationDefaults = getPostPancrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
