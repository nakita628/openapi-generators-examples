import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDrvlcKey() {
  return ['drvlc'] as const
}

export function getFitcerKey() {
  return ['fitcer'] as const
}

export function getRvcerKey() {
  return ['rvcer'] as const
}

export function getVhinscKey() {
  return ['vhinsc'] as const
}

export function getVhtaxKey() {
  return ['vhtax'] as const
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

export function createPostDrvlcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.drvlc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDrvlcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFitcerCertificateMutationKey() {
  return ['fitcer', '/fitcer/certificate', 'POST'] as const
}

export function getPostFitcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fitcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fitcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fitcer.certificate.post>[0]
      options?: Parameters<typeof client.fitcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFitcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fitcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFitcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fitcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fitcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fitcer.certificate.post>[0]
            options?: Parameters<typeof client.fitcer.certificate.post>[1]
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
    const mutationDefaults = getPostFitcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRvcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVhinscCertificateMutationKey() {
  return ['vhinsc', '/vhinsc/certificate', 'POST'] as const
}

export function getPostVhinscCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vhinsc.certificate.post>[0]
      options?: Parameters<typeof client.vhinsc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVhinscCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vhinsc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVhinscCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vhinsc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.vhinsc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.vhinsc.certificate.post>[0]
            options?: Parameters<typeof client.vhinsc.certificate.post>[1]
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
    const mutationDefaults = getPostVhinscCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVhtaxCertificateMutationKey() {
  return ['vhtax', '/vhtax/certificate', 'POST'] as const
}

export function getPostVhtaxCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vhtax.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vhtax.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vhtax.certificate.post>[0]
      options?: Parameters<typeof client.vhtax.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVhtaxCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vhtax.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVhtaxCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vhtax.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.vhtax.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.vhtax.certificate.post>[0]
            options?: Parameters<typeof client.vhtax.certificate.post>[1]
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
    const mutationDefaults = getPostVhtaxCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
