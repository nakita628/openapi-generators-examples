import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostLlcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.llcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.llcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.llcer.certificate.post>[0]
          options?: Parameters<typeof client.llcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLlcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
