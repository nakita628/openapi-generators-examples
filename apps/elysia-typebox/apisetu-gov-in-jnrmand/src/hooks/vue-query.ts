import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getTrcerKey() {
  return ['trcer'] as const
}

export function getPostTrcerCertificateMutationKey() {
  return ['trcer', '/trcer/certificate', 'POST'] as const
}

export function getPostTrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.trcer.certificate.post>[0]
      options?: Parameters<typeof client.trcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.trcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.trcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.trcer.certificate.post>[0]
            options?: Parameters<typeof client.trcer.certificate.post>[1]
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
  const mutationDefaults = getPostTrcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
