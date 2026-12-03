import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPodocKey() {
  return ['podoc'] as const
}

export function getPostPodocCertificateMutationKey() {
  return ['podoc', '/podoc/certificate', 'POST'] as const
}

export function getPostPodocCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.podoc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.podoc.certificate.post>[0]
      options?: Parameters<typeof client.podoc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPodocCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.podoc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPodocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.podoc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.podoc.certificate.post>[0]
            options?: Parameters<typeof client.podoc.certificate.post>[1]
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
    const mutationDefaults = getPostPodocCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
