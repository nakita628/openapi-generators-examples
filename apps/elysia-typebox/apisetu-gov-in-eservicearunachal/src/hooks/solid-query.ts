import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getChcerKey() {
  return ['chcer'] as const
}

export function getDmcerKey() {
  return ['dmcer'] as const
}

export function getDpcerKey() {
  return ['dpcer'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getRscerKey() {
  return ['rscer'] as const
}

export function getShcerKey() {
  return ['shcer'] as const
}

export function getPostChcerCertificateMutationKey() {
  return ['chcer', '/chcer/certificate', 'POST'] as const
}

export function getPostChcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chcer.certificate.post>[0]
      options?: Parameters<typeof client.chcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.chcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.chcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.chcer.certificate.post>[0]
            options?: Parameters<typeof client.chcer.certificate.post>[1]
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
    const mutationDefaults = getPostChcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostDpcerCertificateMutationKey() {
  return ['dpcer', '/dpcer/certificate', 'POST'] as const
}

export function getPostDpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dpcer.certificate.post>[0]
      options?: Parameters<typeof client.dpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dpcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dpcer.certificate.post>[0]
            options?: Parameters<typeof client.dpcer.certificate.post>[1]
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
    const mutationDefaults = getPostDpcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostRscerCertificateMutationKey() {
  return ['rscer', '/rscer/certificate', 'POST'] as const
}

export function getPostRscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rscer.certificate.post>[0]
      options?: Parameters<typeof client.rscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rscer.certificate.post>[0]
            options?: Parameters<typeof client.rscer.certificate.post>[1]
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
    const mutationDefaults = getPostRscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostShcerCertificateMutationKey() {
  return ['shcer', '/shcer/certificate', 'POST'] as const
}

export function getPostShcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shcer.certificate.post>[0]
      options?: Parameters<typeof client.shcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.shcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shcer.certificate.post>[0]
            options?: Parameters<typeof client.shcer.certificate.post>[1]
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
    const mutationDefaults = getPostShcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
