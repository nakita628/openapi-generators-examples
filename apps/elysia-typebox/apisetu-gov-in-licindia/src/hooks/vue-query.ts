import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPodocKey() {
  return ['podoc'] as const
}

export function getPostPodocCertificateMutationKey() {
  return ['podoc', '/podoc/certificate', 'POST'] as const
}

export function getPostPodocCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.podoc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.podoc.certificate.post>[0]
      options?: Parameters<typeof client.podoc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPodocCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.podoc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPodocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.podoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.podoc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.podoc.certificate.post>[0]
            options?: Parameters<typeof client.podoc.certificate.post>[1]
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
  const mutationDefaults = getPostPodocCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
