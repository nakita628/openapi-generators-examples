import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getSkcerKey() {
  return ['skcer'] as const
}

export function getSkmstKey() {
  return ['skmst'] as const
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

export function getPostSkmstCertificateMutationKey() {
  return ['skmst', '/skmst/certificate', 'POST'] as const
}

export function getPostSkmstCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.skmst.certificate.post>[0]
      options?: Parameters<typeof client.skmst.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkmstCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.skmst.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSkmstCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.skmst.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.skmst.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.skmst.certificate.post>[0]
          options?: Parameters<typeof client.skmst.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSkmstCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
