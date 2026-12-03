import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getDpicrKey() {
  return ['dpicr'] as const
}

export function getGovidKey() {
  return ['govid'] as const
}

export function getPostDpicrCertificateMutationKey() {
  return ['dpicr', '/dpicr/certificate', 'POST'] as const
}

export function getPostDpicrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dpicr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dpicr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dpicr.certificate.post>[0]
      options?: Parameters<typeof client.dpicr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDpicrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dpicr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDpicrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dpicr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dpicr.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dpicr.certificate.post>[0]
          options?: Parameters<typeof client.dpicr.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDpicrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostGovidCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.govid.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.govid.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.govid.certificate.post>[0]
          options?: Parameters<typeof client.govid.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGovidCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
