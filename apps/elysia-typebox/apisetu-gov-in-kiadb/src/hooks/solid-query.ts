import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAlltrKey() {
  return ['alltr'] as const
}

export function getBknocKey() {
  return ['bknoc'] as const
}

export function getBpcerKey() {
  return ['bpcer'] as const
}

export function getCfltrKey() {
  return ['cfltr'] as const
}

export function getLcsagKey() {
  return ['lcsag'] as const
}

export function getPscerKey() {
  return ['pscer'] as const
}

export function getPsnocKey() {
  return ['psnoc'] as const
}

export function getWtrblKey() {
  return ['wtrbl'] as const
}

export function getPostAlltrCertificateMutationKey() {
  return ['alltr', '/alltr/certificate', 'POST'] as const
}

export function getPostAlltrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alltr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alltr.certificate.post>[0]
      options?: Parameters<typeof client.alltr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlltrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alltr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAlltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.alltr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.alltr.certificate.post>[0]
            options?: Parameters<typeof client.alltr.certificate.post>[1]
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
    const mutationDefaults = getPostAlltrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBknocCertificateMutationKey() {
  return ['bknoc', '/bknoc/certificate', 'POST'] as const
}

export function getPostBknocCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bknoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bknoc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bknoc.certificate.post>[0]
      options?: Parameters<typeof client.bknoc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBknocCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bknoc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBknocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bknoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bknoc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bknoc.certificate.post>[0]
            options?: Parameters<typeof client.bknoc.certificate.post>[1]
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
    const mutationDefaults = getPostBknocCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBpcerCertificateMutationKey() {
  return ['bpcer', '/bpcer/certificate', 'POST'] as const
}

export function getPostBpcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bpcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bpcer.certificate.post>[0]
      options?: Parameters<typeof client.bpcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBpcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bpcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBpcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bpcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bpcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bpcer.certificate.post>[0]
            options?: Parameters<typeof client.bpcer.certificate.post>[1]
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
    const mutationDefaults = getPostBpcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCfltrCertificateMutationKey() {
  return ['cfltr', '/cfltr/certificate', 'POST'] as const
}

export function getPostCfltrCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cfltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cfltr.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cfltr.certificate.post>[0]
      options?: Parameters<typeof client.cfltr.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCfltrCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cfltr.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCfltrCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cfltr.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cfltr.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cfltr.certificate.post>[0]
            options?: Parameters<typeof client.cfltr.certificate.post>[1]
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
    const mutationDefaults = getPostCfltrCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLcsagCertificateMutationKey() {
  return ['lcsag', '/lcsag/certificate', 'POST'] as const
}

export function getPostLcsagCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lcsag.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lcsag.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lcsag.certificate.post>[0]
      options?: Parameters<typeof client.lcsag.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLcsagCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lcsag.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLcsagCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lcsag.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lcsag.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lcsag.certificate.post>[0]
            options?: Parameters<typeof client.lcsag.certificate.post>[1]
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
    const mutationDefaults = getPostLcsagCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPscerCertificateMutationKey() {
  return ['pscer', '/pscer/certificate', 'POST'] as const
}

export function getPostPscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pscer.certificate.post>[0]
      options?: Parameters<typeof client.pscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pscer.certificate.post>[0]
            options?: Parameters<typeof client.pscer.certificate.post>[1]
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
    const mutationDefaults = getPostPscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPsnocCertificateMutationKey() {
  return ['psnoc', '/psnoc/certificate', 'POST'] as const
}

export function getPostPsnocCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.psnoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.psnoc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.psnoc.certificate.post>[0]
      options?: Parameters<typeof client.psnoc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPsnocCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.psnoc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPsnocCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.psnoc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.psnoc.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.psnoc.certificate.post>[0]
            options?: Parameters<typeof client.psnoc.certificate.post>[1]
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
    const mutationDefaults = getPostPsnocCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWtrblCertificateMutationKey() {
  return ['wtrbl', '/wtrbl/certificate', 'POST'] as const
}

export function getPostWtrblCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wtrbl.certificate.post>[0]
      options?: Parameters<typeof client.wtrbl.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWtrblCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wtrbl.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWtrblCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.wtrbl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wtrbl.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wtrbl.certificate.post>[0]
            options?: Parameters<typeof client.wtrbl.certificate.post>[1]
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
    const mutationDefaults = getPostWtrblCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
