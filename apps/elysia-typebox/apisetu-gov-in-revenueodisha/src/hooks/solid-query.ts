import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostRdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rdcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRdcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRor1bCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ror1b.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRor1bCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
