import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPhcerKey() {
  return ['phcer'] as const
}

export function getRpcerKey() {
  return ['rpcer'] as const
}

export function getPostPhcerCertificateMutationKey() {
  return ['phcer', '/phcer/certificate', 'POST'] as const
}

export function getPostPhcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phcer.certificate.post>[0]
      options?: Parameters<typeof client.phcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.phcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phcer.certificate.post>[0]
            options?: Parameters<typeof client.phcer.certificate.post>[1]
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
  const mutationDefaults = getPostPhcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRpcerCertificateMutationKey() {
  return ['rpcer', '/rpcer/certificate', 'POST'] as const
}

export function getPostRpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rpcer.certificate.post>[0]
      options?: Parameters<typeof client.rpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rpcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rpcer.certificate.post>[0]
            options?: Parameters<typeof client.rpcer.certificate.post>[1]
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
  const mutationDefaults = getPostRpcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
