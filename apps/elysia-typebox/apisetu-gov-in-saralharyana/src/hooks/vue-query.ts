import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getNbcerKey() {
  return ['nbcer'] as const
}

export function getPostNbcerCertificateMutationKey() {
  return ['nbcer', '/nbcer/certificate', 'POST'] as const
}

export function getPostNbcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nbcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nbcer.certificate.post>[0]
      options?: Parameters<typeof client.nbcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNbcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nbcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNbcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nbcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nbcer.certificate.post>[0]
            options?: Parameters<typeof client.nbcer.certificate.post>[1]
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
  const mutationDefaults = getPostNbcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
