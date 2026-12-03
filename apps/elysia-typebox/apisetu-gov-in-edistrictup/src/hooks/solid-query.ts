import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBtcerKey() {
  return ['btcer'] as const
}

export function getCtcerKey() {
  return ['ctcer'] as const
}

export function getDmcerKey() {
  return ['dmcer'] as const
}

export function getDpicrKey() {
  return ['dpicr'] as const
}

export function getDtcerKey() {
  return ['dtcer'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getPostBtcerCertificateMutationKey() {
  return ['btcer', '/btcer/certificate', 'POST'] as const
}

export function getPostBtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.btcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.btcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.btcer.certificate.post>[0]
      options?: Parameters<typeof client.btcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.btcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.btcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.btcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.btcer.certificate.post>[0]
            options?: Parameters<typeof client.btcer.certificate.post>[1]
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
    const mutationDefaults = getPostBtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCtcerCertificateMutationKey() {
  return ['ctcer', '/ctcer/certificate', 'POST'] as const
}

export function getPostCtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ctcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ctcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ctcer.certificate.post>[0]
      options?: Parameters<typeof client.ctcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ctcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ctcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ctcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ctcer.certificate.post>[0]
            options?: Parameters<typeof client.ctcer.certificate.post>[1]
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
    const mutationDefaults = getPostCtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDmcerCertificateMutationKey() {
  return ['dmcer', '/dmcer/certificate', 'POST'] as const
}

export function getPostDmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dmcer.certificate.post>[0]
      options?: Parameters<typeof client.dmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dmcer.certificate.post>[0]
            options?: Parameters<typeof client.dmcer.certificate.post>[1]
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
    const mutationDefaults = getPostDmcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDpicrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dpicr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dpicr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dpicr.certificate.post>[0]
            options?: Parameters<typeof client.dpicr.certificate.post>[1]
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
    const mutationDefaults = getPostDpicrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDtcerCertificateMutationKey() {
  return ['dtcer', '/dtcer/certificate', 'POST'] as const
}

export function getPostDtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dtcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dtcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dtcer.certificate.post>[0]
      options?: Parameters<typeof client.dtcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dtcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dtcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dtcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dtcer.certificate.post>[0]
            options?: Parameters<typeof client.dtcer.certificate.post>[1]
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
    const mutationDefaults = getPostDtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIncerCertificateMutationKey() {
  return ['incer', '/incer/certificate', 'POST'] as const
}

export function getPostIncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.incer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.incer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.incer.certificate.post>[0]
      options?: Parameters<typeof client.incer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.incer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.incer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.incer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.incer.certificate.post>[0]
            options?: Parameters<typeof client.incer.certificate.post>[1]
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
    const mutationDefaults = getPostIncerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
