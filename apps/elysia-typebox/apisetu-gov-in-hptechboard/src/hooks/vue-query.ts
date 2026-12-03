import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getDipcrKey() {
  return ['dipcr'] as const
}

export function getPostDipcrCertificateMutationKey() {
  return ['dipcr', '/dipcr/certificate', 'POST'] as const
}

export function getPostDipcrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dipcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dipcr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dipcr.certificate.post>[0]
      options?: Parameters<typeof client.dipcr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDipcrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dipcr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDipcrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dipcr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dipcr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dipcr.certificate.post>[0]
            options?: Parameters<typeof client.dipcr.certificate.post>[1]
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
  const mutationDefaults = getPostDipcrCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
