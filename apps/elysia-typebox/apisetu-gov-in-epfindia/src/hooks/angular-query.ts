import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getEpfscKey() {
  return ['epfsc'] as const
}

export function getPecerKey() {
  return ['pecer'] as const
}

export function getUncrdKey() {
  return ['uncrd'] as const
}

export function getPostEpfscCertificateMutationKey() {
  return ['epfsc', '/epfsc/certificate', 'POST'] as const
}

export function getPostEpfscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.epfsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.epfsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.epfsc.certificate.post>[0]
      options?: Parameters<typeof client.epfsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEpfscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.epfsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEpfscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.epfsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.epfsc.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.epfsc.certificate.post>[0]
          options?: Parameters<typeof client.epfsc.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEpfscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPecerCertificateMutationKey() {
  return ['pecer', '/pecer/certificate', 'POST'] as const
}

export function getPostPecerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pecer.certificate.post>[0]
      options?: Parameters<typeof client.pecer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPecerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pecer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pecer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pecer.certificate.post>[0]
          options?: Parameters<typeof client.pecer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPecerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostUncrdCertificateMutationKey() {
  return ['uncrd', '/uncrd/certificate', 'POST'] as const
}

export function getPostUncrdCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uncrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uncrd.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uncrd.certificate.post>[0]
      options?: Parameters<typeof client.uncrd.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUncrdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uncrd.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUncrdCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.uncrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.uncrd.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.uncrd.certificate.post>[0]
          options?: Parameters<typeof client.uncrd.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUncrdCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
