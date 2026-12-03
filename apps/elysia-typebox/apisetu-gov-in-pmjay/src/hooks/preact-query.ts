import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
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

export function usePostPmjayCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pmjay.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pmjay.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pmjay.certificate.post>[0]
          options?: Parameters<typeof client.pmjay.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPmjayCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
