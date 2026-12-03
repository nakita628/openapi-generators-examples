import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getHpcerKey() {
  return ['hpcer'] as const
}

export function getHscerKey() {
  return ['hscer'] as const
}

export function getHsmgrKey() {
  return ['hsmgr'] as const
}

export function getSpcerKey() {
  return ['spcer'] as const
}

export function getSscerKey() {
  return ['sscer'] as const
}

export function getPostHpcerCertificateMutationKey() {
  return ['hpcer', '/hpcer/certificate', 'POST'] as const
}

export function getPostHpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hpcer.certificate.post>[0]
      options?: Parameters<typeof client.hpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostHpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hpcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hpcer.certificate.post>[0]
          options?: Parameters<typeof client.hpcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostHscerCertificateMutationKey() {
  return ['hscer', '/hscer/certificate', 'POST'] as const
}

export function getPostHscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hscer.certificate.post>[0]
      options?: Parameters<typeof client.hscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostHscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hscer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hscer.certificate.post>[0]
          options?: Parameters<typeof client.hscer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostHsmgrCertificateMutationKey() {
  return ['hsmgr', '/hsmgr/certificate', 'POST'] as const
}

export function getPostHsmgrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hsmgr.certificate.post>[0]
      options?: Parameters<typeof client.hsmgr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHsmgrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hsmgr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostHsmgrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hsmgr.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hsmgr.certificate.post>[0]
          options?: Parameters<typeof client.hsmgr.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHsmgrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSpcerCertificateMutationKey() {
  return ['spcer', '/spcer/certificate', 'POST'] as const
}

export function getPostSpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spcer.certificate.post>[0]
      options?: Parameters<typeof client.spcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.spcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.spcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.spcer.certificate.post>[0]
          options?: Parameters<typeof client.spcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSscerCertificateMutationKey() {
  return ['sscer', '/sscer/certificate', 'POST'] as const
}

export function getPostSscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sscer.certificate.post>[0]
      options?: Parameters<typeof client.sscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sscer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sscer.certificate.post>[0]
          options?: Parameters<typeof client.sscer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
