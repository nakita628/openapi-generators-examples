import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getRdcerKey() {
  return ['rdcer'] as const
}

export function getRegriiKey() {
  return ['regrii'] as const
}

export function getRmcerKey() {
  return ['rmcer'] as const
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

export function getPostRegriiCertificateMutationKey() {
  return ['regrii', '/regrii/certificate', 'POST'] as const
}

export function getPostRegriiCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.regrii.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.regrii.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.regrii.certificate.post>[0]
      options?: Parameters<typeof client.regrii.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegriiCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regrii.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegriiCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.regrii.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.regrii.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.regrii.certificate.post>[0]
            options?: Parameters<typeof client.regrii.certificate.post>[1]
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
  const mutationDefaults = getPostRegriiCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRmcerCertificateMutationKey() {
  return ['rmcer', '/rmcer/certificate', 'POST'] as const
}

export function getPostRmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rmcer.certificate.post>[0]
      options?: Parameters<typeof client.rmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rmcer.certificate.post>[0]
            options?: Parameters<typeof client.rmcer.certificate.post>[1]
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
  const mutationDefaults = getPostRmcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
