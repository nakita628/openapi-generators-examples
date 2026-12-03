import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDelcsKey() {
  return ['delcs'] as const
}

export function getMalcsKey() {
  return ['malcs'] as const
}

export function getPalcsKey() {
  return ['palcs'] as const
}

export function getRelcsKey() {
  return ['relcs'] as const
}

export function getPostDelcsCertificateMutationKey() {
  return ['delcs', '/delcs/certificate', 'POST'] as const
}

export function getPostDelcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delcs.certificate.post>[0]
      options?: Parameters<typeof client.delcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDelcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDelcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.delcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.delcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.delcs.certificate.post>[0]
            options?: Parameters<typeof client.delcs.certificate.post>[1]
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
    const mutationDefaults = getPostDelcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMalcsCertificateMutationKey() {
  return ['malcs', '/malcs/certificate', 'POST'] as const
}

export function getPostMalcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.malcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.malcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.malcs.certificate.post>[0]
      options?: Parameters<typeof client.malcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMalcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.malcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMalcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.malcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.malcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.malcs.certificate.post>[0]
            options?: Parameters<typeof client.malcs.certificate.post>[1]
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
    const mutationDefaults = getPostMalcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPalcsCertificateMutationKey() {
  return ['palcs', '/palcs/certificate', 'POST'] as const
}

export function getPostPalcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.palcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.palcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.palcs.certificate.post>[0]
      options?: Parameters<typeof client.palcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPalcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.palcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPalcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.palcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.palcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.palcs.certificate.post>[0]
            options?: Parameters<typeof client.palcs.certificate.post>[1]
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
    const mutationDefaults = getPostPalcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRelcsCertificateMutationKey() {
  return ['relcs', '/relcs/certificate', 'POST'] as const
}

export function getPostRelcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.relcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.relcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.relcs.certificate.post>[0]
      options?: Parameters<typeof client.relcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRelcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.relcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRelcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.relcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.relcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.relcs.certificate.post>[0]
            options?: Parameters<typeof client.relcs.certificate.post>[1]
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
    const mutationDefaults = getPostRelcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
