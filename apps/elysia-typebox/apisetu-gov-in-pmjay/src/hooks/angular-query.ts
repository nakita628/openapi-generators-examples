import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getPmjayKey() {
  return ['pmjay'] as const
}

export function getPostPmjayCertificateMutationKey() {
  return ['pmjay', '/pmjay/certificate', 'POST'] as const
}

export function getPostPmjayCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pmjay.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pmjay.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pmjay.certificate.post>[0]
      options?: Parameters<typeof client.pmjay.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPmjayCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pmjay.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPmjayCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pmjay.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pmjay.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pmjay.certificate.post>[0]
          options?: Parameters<typeof client.pmjay.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPmjayCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
