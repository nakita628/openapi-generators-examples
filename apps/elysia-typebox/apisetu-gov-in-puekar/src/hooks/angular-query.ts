import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getHscerKey() {
  return ['hscer'] as const
}

export function getPostHscerCertificateMutationKey() {
  return ['hscer', '/hscer/certificate', 'POST'] as const
}

export function getPostHscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hscer.certificate.post>[0]
      options?: Parameters<typeof client.hscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostHscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hscer.certificate.post>[0]
          options?: Parameters<typeof client.hscer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
