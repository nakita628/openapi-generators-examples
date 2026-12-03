import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIlpmtKey() {
  return ['ilpmt'] as const
}

export function getPostIlpmtCertificateMutationKey() {
  return ['ilpmt', '/ilpmt/certificate', 'POST'] as const
}

export function getPostIlpmtCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ilpmt.certificate.post>[0]
      options?: Parameters<typeof client.ilpmt.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIlpmtCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ilpmt.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIlpmtCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ilpmt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ilpmt.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ilpmt.certificate.post>[0]
            options?: Parameters<typeof client.ilpmt.certificate.post>[1]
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
  const mutationDefaults = getPostIlpmtCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
