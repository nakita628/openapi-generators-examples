import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFmcerKey() {
  return ['fmcer'] as const
}

export function getPostFmcerCertificateMutationKey() {
  return ['fmcer', '/fmcer/certificate', 'POST'] as const
}

export function getPostFmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fmcer.certificate.post>[0]
      options?: Parameters<typeof client.fmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fmcer.certificate.post>[0]
            options?: Parameters<typeof client.fmcer.certificate.post>[1]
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
    const mutationDefaults = getPostFmcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
