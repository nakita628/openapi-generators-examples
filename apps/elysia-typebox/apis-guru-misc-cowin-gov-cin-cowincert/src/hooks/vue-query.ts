import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostPdfCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pdf.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pdf.certificate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pdf.certificate.post>[0]
            options?: Parameters<typeof client.pdf.certificate.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPdfCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
