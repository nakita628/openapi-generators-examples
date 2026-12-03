import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getLpgsvKey() {
  return ['lpgsv'] as const
}

export function getLpgtvKey() {
  return ['lpgtv'] as const
}

export function getPostLpgsvCertificateMutationKey() {
  return ['lpgsv', '/lpgsv/certificate', 'POST'] as const
}

export function getPostLpgsvCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lpgsv.certificate.post>[0]
      options?: Parameters<typeof client.lpgsv.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLpgsvCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lpgsv.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLpgsvCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgsv.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lpgsv.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lpgsv.certificate.post>[0]
            options?: Parameters<typeof client.lpgsv.certificate.post>[1]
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
  const mutationDefaults = getPostLpgsvCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLpgtvCertificateMutationKey() {
  return ['lpgtv', '/lpgtv/certificate', 'POST'] as const
}

export function getPostLpgtvCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lpgtv.certificate.post>[0]
      options?: Parameters<typeof client.lpgtv.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLpgtvCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lpgtv.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLpgtvCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lpgtv.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lpgtv.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lpgtv.certificate.post>[0]
            options?: Parameters<typeof client.lpgtv.certificate.post>[1]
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
  const mutationDefaults = getPostLpgtvCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
