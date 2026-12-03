import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMrcerKey() {
  return ['mrcer'] as const
}

export function getPostMrcerCertificateMutationKey() {
  return ['mrcer', '/mrcer/certificate', 'POST'] as const
}

export function getPostMrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mrcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mrcer.certificate.post>[0]
      options?: Parameters<typeof client.mrcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mrcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mrcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mrcer.certificate.post>[0]
            options?: Parameters<typeof client.mrcer.certificate.post>[1]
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
  const mutationDefaults = getPostMrcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
