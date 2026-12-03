import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDgmstKey() {
  return ['dgmst'] as const
}

export function getPostDgmstCertificateMutationKey() {
  return ['dgmst', '/dgmst/certificate', 'POST'] as const
}

export function getPostDgmstCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dgmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dgmst.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dgmst.certificate.post>[0]
      options?: Parameters<typeof client.dgmst.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDgmstCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dgmst.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDgmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dgmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dgmst.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dgmst.certificate.post>[0]
            options?: Parameters<typeof client.dgmst.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDgmstCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
