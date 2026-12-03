import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getKecerKey() {
  return ['kecer'] as const
}

export function getTapcnKey() {
  return ['tapcn'] as const
}

export function getTdlcsKey() {
  return ['tdlcs'] as const
}

export function getUgdcnKey() {
  return ['ugdcn'] as const
}

export function getPostKecerCertificateMutationKey() {
  return ['kecer', '/kecer/certificate', 'POST'] as const
}

export function getPostKecerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kecer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.kecer.certificate.post>[0]
      options?: Parameters<typeof client.kecer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKecerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kecer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKecerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.kecer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.kecer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.kecer.certificate.post>[0]
            options?: Parameters<typeof client.kecer.certificate.post>[1]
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
    const mutationDefaults = getPostKecerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTapcnCertificateMutationKey() {
  return ['tapcn', '/tapcn/certificate', 'POST'] as const
}

export function getPostTapcnCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tapcn.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tapcn.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tapcn.certificate.post>[0]
      options?: Parameters<typeof client.tapcn.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTapcnCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tapcn.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTapcnCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tapcn.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tapcn.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tapcn.certificate.post>[0]
            options?: Parameters<typeof client.tapcn.certificate.post>[1]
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
    const mutationDefaults = getPostTapcnCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTdlcsCertificateMutationKey() {
  return ['tdlcs', '/tdlcs/certificate', 'POST'] as const
}

export function getPostTdlcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tdlcs.certificate.post>[0]
      options?: Parameters<typeof client.tdlcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTdlcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tdlcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTdlcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tdlcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tdlcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tdlcs.certificate.post>[0]
            options?: Parameters<typeof client.tdlcs.certificate.post>[1]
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
    const mutationDefaults = getPostTdlcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUgdcnCertificateMutationKey() {
  return ['ugdcn', '/ugdcn/certificate', 'POST'] as const
}

export function getPostUgdcnCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ugdcn.certificate.post>[0]
      options?: Parameters<typeof client.ugdcn.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUgdcnCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ugdcn.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUgdcnCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ugdcn.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ugdcn.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ugdcn.certificate.post>[0]
            options?: Parameters<typeof client.ugdcn.certificate.post>[1]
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
    const mutationDefaults = getPostUgdcnCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
