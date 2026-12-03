import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getSocerKey() {
  return ['socer'] as const
}

export function getPostSocerCertificateMutationKey() {
  return ['socer', '/socer/certificate', 'POST'] as const
}

export function getPostSocerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.socer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.socer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.socer.certificate.post>[0]
      options?: Parameters<typeof client.socer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.socer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSocerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.socer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.socer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.socer.certificate.post>[0]
          options?: Parameters<typeof client.socer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSocerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
