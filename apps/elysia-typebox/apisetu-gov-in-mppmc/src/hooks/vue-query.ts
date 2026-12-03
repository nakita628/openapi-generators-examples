import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getSocerKey() {
  return ['socer'] as const
}

export function getPostSocerCertificateMutationKey() {
  return ['socer', '/socer/certificate', 'POST'] as const
}

export function getPostSocerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.socer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.socer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.socer.certificate.post>[0]
      options?: Parameters<typeof client.socer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.socer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSocerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.socer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.socer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.socer.certificate.post>[0]
            options?: Parameters<typeof client.socer.certificate.post>[1]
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
  const mutationDefaults = getPostSocerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
