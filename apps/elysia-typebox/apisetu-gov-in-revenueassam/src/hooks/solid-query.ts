import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostNncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nncer.certificate.post>[0]
            options?: Parameters<typeof client.nncer.certificate.post>[1]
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
    const mutationDefaults = getPostNncerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
