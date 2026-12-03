import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getTdcerKey() {
  return ['tdcer'] as const
}

export function getPostTdcerCertificateMutationKey() {
  return ['tdcer', '/tdcer/certificate', 'POST'] as const
}

export function getPostTdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tdcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tdcer.certificate.post>[0]
      options?: Parameters<typeof client.tdcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tdcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tdcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tdcer.certificate.post>[0]
            options?: Parameters<typeof client.tdcer.certificate.post>[1]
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
  const mutationDefaults = getPostTdcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
