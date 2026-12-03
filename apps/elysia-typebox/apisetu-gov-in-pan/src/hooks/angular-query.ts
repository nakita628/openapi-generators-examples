import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostPancrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pancr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pancr.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pancr.certificate.post>[0]
          options?: Parameters<typeof client.pancr.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPancrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
