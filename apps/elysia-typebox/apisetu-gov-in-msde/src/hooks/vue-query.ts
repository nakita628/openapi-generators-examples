import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIticrKey() {
  return ['iticr'] as const
}

export function getPostIticrCertificateMutationKey() {
  return ['iticr', '/iticr/certificate', 'POST'] as const
}

export function getPostIticrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.iticr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.iticr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.iticr.certificate.post>[0]
      options?: Parameters<typeof client.iticr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIticrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iticr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIticrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.iticr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.iticr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.iticr.certificate.post>[0]
            options?: Parameters<typeof client.iticr.certificate.post>[1]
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
  const mutationDefaults = getPostIticrCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
