import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPdfKey() {
  return ['pdf'] as const
}

export function getPostPdfCertificateMutationKey() {
  return ['pdf', '/pdf/certificate', 'POST'] as const
}

export function getPostPdfCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pdf.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pdf.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pdf.certificate.post>[0]
      options?: Parameters<typeof client.pdf.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPdfCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pdf.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPdfCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pdf.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pdf.certificate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pdf.certificate.post>[0]
            options?: Parameters<typeof client.pdf.certificate.post>[1]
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
    const mutationDefaults = getPostPdfCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
