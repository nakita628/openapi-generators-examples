import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGovidKey() {
  return ['govid'] as const
}

export function getMbcerKey() {
  return ['mbcer'] as const
}

export function getPostGovidCertificateMutationKey() {
  return ['govid', '/govid/certificate', 'POST'] as const
}

export function getPostGovidCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.govid.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.govid.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.govid.certificate.post>[0]
      options?: Parameters<typeof client.govid.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGovidCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.govid.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGovidCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.govid.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.govid.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.govid.certificate.post>[0]
            options?: Parameters<typeof client.govid.certificate.post>[1]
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
  const mutationDefaults = getPostGovidCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMbcerCertificateMutationKey() {
  return ['mbcer', '/mbcer/certificate', 'POST'] as const
}

export function getPostMbcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mbcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mbcer.certificate.post>[0]
      options?: Parameters<typeof client.mbcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMbcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mbcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMbcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mbcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mbcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mbcer.certificate.post>[0]
            options?: Parameters<typeof client.mbcer.certificate.post>[1]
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
  const mutationDefaults = getPostMbcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
