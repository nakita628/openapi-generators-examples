import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostPodocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.podoc.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.podoc.certificate.post>[0]
          options?: Parameters<typeof client.podoc.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPodocCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
