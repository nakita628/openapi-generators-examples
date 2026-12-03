import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getRdcerKey() {
  return ['rdcer'] as const
}

export function getRor1bKey() {
  return ['ror1b'] as const
}

export function getPostRdcerCertificateMutationKey() {
  return ['rdcer', '/rdcer/certificate', 'POST'] as const
}

export function getPostRdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rdcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rdcer.certificate.post>[0]
      options?: Parameters<typeof client.rdcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rdcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rdcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rdcer.certificate.post>[0]
            options?: Parameters<typeof client.rdcer.certificate.post>[1]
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
  const mutationDefaults = getPostRdcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRor1bCertificateMutationKey() {
  return ['ror1b', '/ror1b/certificate', 'POST'] as const
}

export function getPostRor1bCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ror1b.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ror1b.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ror1b.certificate.post>[0]
      options?: Parameters<typeof client.ror1b.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRor1bCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ror1b.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRor1bCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ror1b.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ror1b.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ror1b.certificate.post>[0]
            options?: Parameters<typeof client.ror1b.certificate.post>[1]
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
  const mutationDefaults = getPostRor1bCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
