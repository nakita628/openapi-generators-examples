import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getLabrpKey() {
  return ['labrp'] as const
}

export function getPostLabrpCertificateMutationKey() {
  return ['labrp', '/labrp/certificate', 'POST'] as const
}

export function getPostLabrpCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labrp.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labrp.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labrp.certificate.post>[0]
      options?: Parameters<typeof client.labrp.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabrpCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labrp.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabrpCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.labrp.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.labrp.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.labrp.certificate.post>[0]
            options?: Parameters<typeof client.labrp.certificate.post>[1]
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
  const mutationDefaults = getPostLabrpCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
