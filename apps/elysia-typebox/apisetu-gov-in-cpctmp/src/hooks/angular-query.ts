import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getSkmstKey() {
  return ['skmst'] as const
}

export function getPostSkmstCertificateMutationKey() {
  return ['skmst', '/skmst/certificate', 'POST'] as const
}

export function getPostSkmstCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skmst.certificate.post>[0]
      options?: Parameters<typeof client.skmst.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkmstCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skmst.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSkmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.skmst.certificate.post>[0]
          options?: Parameters<typeof client.skmst.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSkmstCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
