import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAlsfcKey() {
  return ['alsfc'] as const
}

export function getClcerKey() {
  return ['clcer'] as const
}

export function getSrcerKey() {
  return ['srcer'] as const
}

export function getPostAlsfcCertificateMutationKey() {
  return ['alsfc', '/alsfc/certificate', 'POST'] as const
}

export function getPostAlsfcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alsfc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alsfc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alsfc.certificate.post>[0]
      options?: Parameters<typeof client.alsfc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlsfcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alsfc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlsfcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alsfc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.alsfc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.alsfc.certificate.post>[0]
            options?: Parameters<typeof client.alsfc.certificate.post>[1]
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
  const mutationDefaults = getPostAlsfcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClcerCertificateMutationKey() {
  return ['clcer', '/clcer/certificate', 'POST'] as const
}

export function getPostClcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clcer.certificate.post>[0]
      options?: Parameters<typeof client.clcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.clcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.clcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.clcer.certificate.post>[0]
            options?: Parameters<typeof client.clcer.certificate.post>[1]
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
  const mutationDefaults = getPostClcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSrcerCertificateMutationKey() {
  return ['srcer', '/srcer/certificate', 'POST'] as const
}

export function getPostSrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.srcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.srcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.srcer.certificate.post>[0]
      options?: Parameters<typeof client.srcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.srcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.srcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.srcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.srcer.certificate.post>[0]
            options?: Parameters<typeof client.srcer.certificate.post>[1]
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
  const mutationDefaults = getPostSrcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
