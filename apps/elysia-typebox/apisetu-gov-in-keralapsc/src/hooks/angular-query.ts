import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getOtcerKey() {
  return ['otcer'] as const
}

export function getPostOtcerCertificateMutationKey() {
  return ['otcer', '/otcer/certificate', 'POST'] as const
}

export function getPostOtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.otcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.otcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.otcer.certificate.post>[0]
      options?: Parameters<typeof client.otcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.otcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.otcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.otcer.certificate.post>[0]
          options?: Parameters<typeof client.otcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
