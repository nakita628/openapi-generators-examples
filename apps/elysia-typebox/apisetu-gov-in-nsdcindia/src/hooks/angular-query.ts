import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getEscerKey() {
  return ['escer'] as const
}

export function getSkcerKey() {
  return ['skcer'] as const
}

export function getPostEscerCertificateMutationKey() {
  return ['escer', '/escer/certificate', 'POST'] as const
}

export function getPostEscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.escer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.escer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.escer.certificate.post>[0]
      options?: Parameters<typeof client.escer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.escer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.escer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.escer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.escer.certificate.post>[0]
          options?: Parameters<typeof client.escer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSkcerCertificateMutationKey() {
  return ['skcer', '/skcer/certificate', 'POST'] as const
}

export function getPostSkcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skcer.certificate.post>[0]
      options?: Parameters<typeof client.skcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSkcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.skcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.skcer.certificate.post>[0]
          options?: Parameters<typeof client.skcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSkcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
