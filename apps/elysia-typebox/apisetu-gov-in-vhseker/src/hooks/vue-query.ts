import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getVochseKey() {
  return ['vochse'] as const
}

export function getPostVochseCertificateMutationKey() {
  return ['vochse', '/vochse/certificate', 'POST'] as const
}

export function getPostVochseCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vochse.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vochse.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vochse.certificate.post>[0]
      options?: Parameters<typeof client.vochse.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVochseCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vochse.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVochseCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vochse.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.vochse.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.vochse.certificate.post>[0]
            options?: Parameters<typeof client.vochse.certificate.post>[1]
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
  const mutationDefaults = getPostVochseCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
