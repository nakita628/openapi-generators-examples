import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAgcerKey() {
  return ['agcer'] as const
}

export function getBacerKey() {
  return ['bacer'] as const
}

export function getBhcerKey() {
  return ['bhcer'] as const
}

export function getChcerKey() {
  return ['chcer'] as const
}

export function getDccerKey() {
  return ['dccer'] as const
}

export function getFfcerKey() {
  return ['ffcer'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getLhcerKey() {
  return ['lhcer'] as const
}

export function getMncerKey() {
  return ['mncer'] as const
}

export function getObcerKey() {
  return ['obcer'] as const
}

export function getPsprtKey() {
  return ['psprt'] as const
}

export function getRacerKey() {
  return ['racer'] as const
}

export function getRmcerKey() {
  return ['rmcer'] as const
}

export function getShcerKey() {
  return ['shcer'] as const
}

export function getPostAgcerCertificateMutationKey() {
  return ['agcer', '/agcer/certificate', 'POST'] as const
}

export function getPostAgcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agcer.certificate.post>[0]
      options?: Parameters<typeof client.agcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAgcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.agcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.agcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.agcer.certificate.post>[0]
            options?: Parameters<typeof client.agcer.certificate.post>[1]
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
    const mutationDefaults = getPostAgcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBacerCertificateMutationKey() {
  return ['bacer', '/bacer/certificate', 'POST'] as const
}

export function getPostBacerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bacer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bacer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bacer.certificate.post>[0]
      options?: Parameters<typeof client.bacer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBacerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bacer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBacerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bacer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bacer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bacer.certificate.post>[0]
            options?: Parameters<typeof client.bacer.certificate.post>[1]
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
    const mutationDefaults = getPostBacerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBhcerCertificateMutationKey() {
  return ['bhcer', '/bhcer/certificate', 'POST'] as const
}

export function getPostBhcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bhcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bhcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bhcer.certificate.post>[0]
      options?: Parameters<typeof client.bhcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBhcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bhcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBhcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.bhcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bhcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bhcer.certificate.post>[0]
            options?: Parameters<typeof client.bhcer.certificate.post>[1]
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
    const mutationDefaults = getPostBhcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function getPostDccerCertificateMutationKey() {
  return ['dccer', '/dccer/certificate', 'POST'] as const
}

export function getPostDccerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dccer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dccer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dccer.certificate.post>[0]
      options?: Parameters<typeof client.dccer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDccerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dccer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDccerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dccer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dccer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dccer.certificate.post>[0]
            options?: Parameters<typeof client.dccer.certificate.post>[1]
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
    const mutationDefaults = getPostDccerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFfcerCertificateMutationKey() {
  return ['ffcer', '/ffcer/certificate', 'POST'] as const
}

export function getPostFfcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ffcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ffcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ffcer.certificate.post>[0]
      options?: Parameters<typeof client.ffcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFfcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ffcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFfcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ffcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ffcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ffcer.certificate.post>[0]
            options?: Parameters<typeof client.ffcer.certificate.post>[1]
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
    const mutationDefaults = getPostFfcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostLhcerCertificateMutationKey() {
  return ['lhcer', '/lhcer/certificate', 'POST'] as const
}

export function getPostLhcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lhcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lhcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lhcer.certificate.post>[0]
      options?: Parameters<typeof client.lhcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLhcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lhcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLhcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lhcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lhcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lhcer.certificate.post>[0]
            options?: Parameters<typeof client.lhcer.certificate.post>[1]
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
    const mutationDefaults = getPostLhcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMncerCertificateMutationKey() {
  return ['mncer', '/mncer/certificate', 'POST'] as const
}

export function getPostMncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mncer.certificate.post>[0]
      options?: Parameters<typeof client.mncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mncer.certificate.post>[0]
            options?: Parameters<typeof client.mncer.certificate.post>[1]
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
    const mutationDefaults = getPostMncerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostObcerCertificateMutationKey() {
  return ['obcer', '/obcer/certificate', 'POST'] as const
}

export function getPostObcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.obcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.obcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.obcer.certificate.post>[0]
      options?: Parameters<typeof client.obcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.obcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostObcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.obcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.obcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.obcer.certificate.post>[0]
            options?: Parameters<typeof client.obcer.certificate.post>[1]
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
    const mutationDefaults = getPostObcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPsprtCertificateMutationKey() {
  return ['psprt', '/psprt/certificate', 'POST'] as const
}

export function getPostPsprtCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.psprt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.psprt.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.psprt.certificate.post>[0]
      options?: Parameters<typeof client.psprt.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPsprtCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.psprt.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPsprtCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.psprt.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.psprt.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.psprt.certificate.post>[0]
            options?: Parameters<typeof client.psprt.certificate.post>[1]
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
    const mutationDefaults = getPostPsprtCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRacerCertificateMutationKey() {
  return ['racer', '/racer/certificate', 'POST'] as const
}

export function getPostRacerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.racer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.racer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.racer.certificate.post>[0]
      options?: Parameters<typeof client.racer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRacerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.racer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRacerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.racer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.racer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.racer.certificate.post>[0]
            options?: Parameters<typeof client.racer.certificate.post>[1]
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
    const mutationDefaults = getPostRacerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRmcerCertificateMutationKey() {
  return ['rmcer', '/rmcer/certificate', 'POST'] as const
}

export function getPostRmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rmcer.certificate.post>[0]
      options?: Parameters<typeof client.rmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rmcer.certificate.post>[0]
            options?: Parameters<typeof client.rmcer.certificate.post>[1]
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
    const mutationDefaults = getPostRmcerCertificateMutationOptions<TError, TOnMutateResult>()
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
