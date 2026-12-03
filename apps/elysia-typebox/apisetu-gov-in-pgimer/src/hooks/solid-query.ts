import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getLabrpKey() {
  return ['labrp'] as const
}

export function getPostLabrpCertificateMutationKey() {
  return ['labrp', '/labrp/certificate', 'POST'] as const
}

export function getPostLabrpCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labrp.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labrp.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labrp.certificate.post>[0]
      options?: Parameters<typeof client.labrp.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabrpCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labrp.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLabrpCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.labrp.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.labrp.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.labrp.certificate.post>[0]
            options?: Parameters<typeof client.labrp.certificate.post>[1]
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
    const mutationDefaults = getPostLabrpCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
