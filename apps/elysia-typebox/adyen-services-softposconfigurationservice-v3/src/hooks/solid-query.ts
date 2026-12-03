import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getPostAuthCertificateMutationKey() {
  return ['auth', '/auth/certificate', 'POST'] as const
}

export function getPostAuthCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.certificate.post>[0]
      options?: Parameters<typeof client.auth.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.certificate.post>[0]
            options?: Parameters<typeof client.auth.certificate.post>[1]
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
    const mutationDefaults = getPostAuthCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
