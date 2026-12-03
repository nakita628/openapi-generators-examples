import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEtcerKey() {
  return ['etcer'] as const
}

export function getGovidKey() {
  return ['govid'] as const
}

export function getSicerKey() {
  return ['sicer'] as const
}

export function getPostEtcerCertificateMutationKey() {
  return ['etcer', '/etcer/certificate', 'POST'] as const
}

export function getPostEtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.etcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.etcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.etcer.certificate.post>[0]
      options?: Parameters<typeof client.etcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.etcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.etcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.etcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.etcer.certificate.post>[0]
            options?: Parameters<typeof client.etcer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGovidCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.govid.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.govid.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.govid.certificate.post>[0]
            options?: Parameters<typeof client.govid.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGovidCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSicerCertificateMutationKey() {
  return ['sicer', '/sicer/certificate', 'POST'] as const
}

export function getPostSicerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sicer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sicer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sicer.certificate.post>[0]
      options?: Parameters<typeof client.sicer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSicerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sicer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSicerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sicer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sicer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sicer.certificate.post>[0]
            options?: Parameters<typeof client.sicer.certificate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSicerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
