import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getDipcrKey() {
  return ['dipcr'] as const
}

export function getPostDipcrCertificateMutationKey() {
  return ['dipcr', '/dipcr/certificate', 'POST'] as const
}

export function getPostDipcrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dipcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dipcr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dipcr.certificate.post>[0]
      options?: Parameters<typeof client.dipcr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDipcrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dipcr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDipcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dipcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dipcr.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dipcr.certificate.post>[0]
          options?: Parameters<typeof client.dipcr.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDipcrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
