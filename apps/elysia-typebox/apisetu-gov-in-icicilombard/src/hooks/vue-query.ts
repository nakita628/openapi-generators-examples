import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCripcKey() {
  return ['cripc'] as const
}

export function getCvipcKey() {
  return ['cvipc'] as const
}

export function getHlipcKey() {
  return ['hlipc'] as const
}

export function getHmipcKey() {
  return ['hmipc'] as const
}

export function getMiipcKey() {
  return ['miipc'] as const
}

export function getTripcKey() {
  return ['tripc'] as const
}

export function getTwipcKey() {
  return ['twipc'] as const
}

export function getPostCripcCertificateMutationKey() {
  return ['cripc', '/cripc/certificate', 'POST'] as const
}

export function getPostCripcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cripc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cripc.certificate.post>[0]
      options?: Parameters<typeof client.cripc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCripcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cripc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cripc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cripc.certificate.post>[0]
            options?: Parameters<typeof client.cripc.certificate.post>[1]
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
  const mutationDefaults = getPostCripcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCvipcCertificateMutationKey() {
  return ['cvipc', '/cvipc/certificate', 'POST'] as const
}

export function getPostCvipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cvipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cvipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cvipc.certificate.post>[0]
      options?: Parameters<typeof client.cvipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCvipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cvipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCvipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cvipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cvipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cvipc.certificate.post>[0]
            options?: Parameters<typeof client.cvipc.certificate.post>[1]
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
  const mutationDefaults = getPostCvipcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHlipcCertificateMutationKey() {
  return ['hlipc', '/hlipc/certificate', 'POST'] as const
}

export function getPostHlipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hlipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hlipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hlipc.certificate.post>[0]
      options?: Parameters<typeof client.hlipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHlipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hlipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHlipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hlipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hlipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hlipc.certificate.post>[0]
            options?: Parameters<typeof client.hlipc.certificate.post>[1]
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
  const mutationDefaults = getPostHlipcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHmipcCertificateMutationKey() {
  return ['hmipc', '/hmipc/certificate', 'POST'] as const
}

export function getPostHmipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hmipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hmipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hmipc.certificate.post>[0]
      options?: Parameters<typeof client.hmipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHmipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hmipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHmipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hmipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.hmipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.hmipc.certificate.post>[0]
            options?: Parameters<typeof client.hmipc.certificate.post>[1]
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
  const mutationDefaults = getPostHmipcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMiipcCertificateMutationKey() {
  return ['miipc', '/miipc/certificate', 'POST'] as const
}

export function getPostMiipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.miipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.miipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.miipc.certificate.post>[0]
      options?: Parameters<typeof client.miipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMiipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.miipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMiipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.miipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.miipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.miipc.certificate.post>[0]
            options?: Parameters<typeof client.miipc.certificate.post>[1]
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
  const mutationDefaults = getPostMiipcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTripcCertificateMutationKey() {
  return ['tripc', '/tripc/certificate', 'POST'] as const
}

export function getPostTripcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tripc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tripc.certificate.post>[0]
      options?: Parameters<typeof client.tripc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTripcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tripc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTripcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.tripc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tripc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tripc.certificate.post>[0]
            options?: Parameters<typeof client.tripc.certificate.post>[1]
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
  const mutationDefaults = getPostTripcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTwipcCertificateMutationKey() {
  return ['twipc', '/twipc/certificate', 'POST'] as const
}

export function getPostTwipcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.twipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.twipc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.twipc.certificate.post>[0]
      options?: Parameters<typeof client.twipc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTwipcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.twipc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTwipcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.twipc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.twipc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.twipc.certificate.post>[0]
            options?: Parameters<typeof client.twipc.certificate.post>[1]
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
  const mutationDefaults = getPostTwipcCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
