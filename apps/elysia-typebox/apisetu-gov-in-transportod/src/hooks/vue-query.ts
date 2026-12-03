import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getDrvlcKey() {
  return ['drvlc'] as const
}

export function getRvcerKey() {
  return ['rvcer'] as const
}

export function getPostDrvlcCertificateMutationKey() {
  return ['drvlc', '/drvlc/certificate', 'POST'] as const
}

export function getPostDrvlcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.drvlc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.drvlc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.drvlc.certificate.post>[0]
      options?: Parameters<typeof client.drvlc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrvlcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drvlc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrvlcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.drvlc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.drvlc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.drvlc.certificate.post>[0]
            options?: Parameters<typeof client.drvlc.certificate.post>[1]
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
  const mutationDefaults = getPostDrvlcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRvcerCertificateMutationKey() {
  return ['rvcer', '/rvcer/certificate', 'POST'] as const
}

export function getPostRvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rvcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rvcer.certificate.post>[0]
      options?: Parameters<typeof client.rvcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rvcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rvcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rvcer.certificate.post>[0]
            options?: Parameters<typeof client.rvcer.certificate.post>[1]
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
  const mutationDefaults = getPostRvcerCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
