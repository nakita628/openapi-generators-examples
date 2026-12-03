import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApmclKey() {
  return ['apmcl'] as const
}

export function getPostApmclCertificateMutationKey() {
  return ['apmcl', '/apmcl/certificate', 'POST'] as const
}

export function getPostApmclCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apmcl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apmcl.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apmcl.certificate.post>[0]
      options?: Parameters<typeof client.apmcl.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApmclCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apmcl.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApmclCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.apmcl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.apmcl.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.apmcl.certificate.post>[0]
            options?: Parameters<typeof client.apmcl.certificate.post>[1]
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
    const mutationDefaults = getPostApmclCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
