import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getNncerKey() {
  return ['nncer'] as const
}

export function getPostNncerCertificateMutationKey() {
  return ['nncer', '/nncer/certificate', 'POST'] as const
}

export function getPostNncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nncer.certificate.post>[0]
      options?: Parameters<typeof client.nncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.nncer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.nncer.certificate.post>[0]
          options?: Parameters<typeof client.nncer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNncerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
