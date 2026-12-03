import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPecerKey() {
  return ['pecer'] as const
}

export function getPostPecerCertificateMutationKey() {
  return ['pecer', '/pecer/certificate', 'POST'] as const
}

export function getPostPecerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pecer.certificate.post>[0]
      options?: Parameters<typeof client.pecer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPecerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pecer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pecer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pecer.certificate.post>[0]
            options?: Parameters<typeof client.pecer.certificate.post>[1]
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
  const mutationDefaults = getPostPecerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
