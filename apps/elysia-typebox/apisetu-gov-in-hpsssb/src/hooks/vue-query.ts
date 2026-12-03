import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAdcrdKey() {
  return ['adcrd'] as const
}

export function getPostAdcrdCertificateMutationKey() {
  return ['adcrd', '/adcrd/certificate', 'POST'] as const
}

export function getPostAdcrdCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.adcrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.adcrd.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.adcrd.certificate.post>[0]
      options?: Parameters<typeof client.adcrd.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdcrdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adcrd.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdcrdCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.adcrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.adcrd.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.adcrd.certificate.post>[0]
            options?: Parameters<typeof client.adcrd.certificate.post>[1]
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
  const mutationDefaults = getPostAdcrdCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
