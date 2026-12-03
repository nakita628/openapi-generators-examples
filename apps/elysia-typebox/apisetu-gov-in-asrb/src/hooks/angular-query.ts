import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getMrcerKey() {
  return ['mrcer'] as const
}

export function getPostMrcerCertificateMutationKey() {
  return ['mrcer', '/mrcer/certificate', 'POST'] as const
}

export function getPostMrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mrcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mrcer.certificate.post>[0]
      options?: Parameters<typeof client.mrcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mrcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mrcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mrcer.certificate.post>[0]
          options?: Parameters<typeof client.mrcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMrcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
