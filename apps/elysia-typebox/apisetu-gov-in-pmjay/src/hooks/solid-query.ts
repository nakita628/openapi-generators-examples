import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostPmjayCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pmjay.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pmjay.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pmjay.certificate.post>[0]
            options?: Parameters<typeof client.pmjay.certificate.post>[1]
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
    const mutationDefaults = getPostPmjayCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
