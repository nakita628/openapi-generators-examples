import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCmcerKey() {
  return ['cmcer'] as const
}

export function getCncerKey() {
  return ['cncer'] as const
}

export function getCtcerKey() {
  return ['ctcer'] as const
}

export function getDmcerKey() {
  return ['dmcer'] as const
}

export function getDpcerKey() {
  return ['dpcer'] as const
}

export function getDscerKey() {
  return ['dscer'] as const
}

export function getFmcerKey() {
  return ['fmcer'] as const
}

export function getIdcerKey() {
  return ['idcer'] as const
}

export function getImcerKey() {
  return ['imcer'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getLfcerKey() {
  return ['lfcer'] as const
}

export function getLhcerKey() {
  return ['lhcer'] as const
}

export function getLocerKey() {
  return ['locer'] as const
}

export function getMncerKey() {
  return ['mncer'] as const
}

export function getNrcerKey() {
  return ['nrcer'] as const
}

export function getNtcerKey() {
  return ['ntcer'] as const
}

export function getOscerKey() {
  return ['oscer'] as const
}

export function getPncerKey() {
  return ['pncer'] as const
}

export function getPscerKey() {
  return ['pscer'] as const
}

export function getRlcerKey() {
  return ['rlcer'] as const
}

export function getRscerKey() {
  return ['rscer'] as const
}

export function getSlcerKey() {
  return ['slcer'] as const
}

export function getVlcerKey() {
  return ['vlcer'] as const
}

export function getWwcerKey() {
  return ['wwcer'] as const
}

export function getPostCmcerCertificateMutationKey() {
  return ['cmcer', '/cmcer/certificate', 'POST'] as const
}

export function getPostCmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cmcer.certificate.post>[0]
      options?: Parameters<typeof client.cmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cmcer.certificate.post>[0]
            options?: Parameters<typeof client.cmcer.certificate.post>[1]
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
    const mutationDefaults = getPostCmcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCncerCertificateMutationKey() {
  return ['cncer', '/cncer/certificate', 'POST'] as const
}

export function getPostCncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cncer.certificate.post>[0]
      options?: Parameters<typeof client.cncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cncer.certificate.post>[0]
            options?: Parameters<typeof client.cncer.certificate.post>[1]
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
    const mutationDefaults = getPostCncerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostDscerCertificateMutationKey() {
  return ['dscer', '/dscer/certificate', 'POST'] as const
}

export function getPostDscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dscer.certificate.post>[0]
      options?: Parameters<typeof client.dscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dscer.certificate.post>[0]
            options?: Parameters<typeof client.dscer.certificate.post>[1]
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
    const mutationDefaults = getPostDscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFmcerCertificateMutationKey() {
  return ['fmcer', '/fmcer/certificate', 'POST'] as const
}

export function getPostFmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fmcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fmcer.certificate.post>[0]
      options?: Parameters<typeof client.fmcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fmcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fmcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fmcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fmcer.certificate.post>[0]
            options?: Parameters<typeof client.fmcer.certificate.post>[1]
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
    const mutationDefaults = getPostFmcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdcerCertificateMutationKey() {
  return ['idcer', '/idcer/certificate', 'POST'] as const
}

export function getPostIdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.idcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.idcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.idcer.certificate.post>[0]
      options?: Parameters<typeof client.idcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.idcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.idcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.idcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.idcer.certificate.post>[0]
            options?: Parameters<typeof client.idcer.certificate.post>[1]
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
    const mutationDefaults = getPostIdcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostImcerCertificateMutationKey() {
  return ['imcer', '/imcer/certificate', 'POST'] as const
}

export function getPostImcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imcer.certificate.post>[0]
      options?: Parameters<typeof client.imcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.imcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.imcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.imcer.certificate.post>[0]
            options?: Parameters<typeof client.imcer.certificate.post>[1]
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
    const mutationDefaults = getPostImcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostLfcerCertificateMutationKey() {
  return ['lfcer', '/lfcer/certificate', 'POST'] as const
}

export function getPostLfcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lfcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lfcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lfcer.certificate.post>[0]
      options?: Parameters<typeof client.lfcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLfcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lfcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLfcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lfcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lfcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lfcer.certificate.post>[0]
            options?: Parameters<typeof client.lfcer.certificate.post>[1]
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
    const mutationDefaults = getPostLfcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostLocerCertificateMutationKey() {
  return ['locer', '/locer/certificate', 'POST'] as const
}

export function getPostLocerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.locer.certificate.post>[0]
      options?: Parameters<typeof client.locer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLocerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.locer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.locer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.locer.certificate.post>[0]
            options?: Parameters<typeof client.locer.certificate.post>[1]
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
    const mutationDefaults = getPostLocerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostNrcerCertificateMutationKey() {
  return ['nrcer', '/nrcer/certificate', 'POST'] as const
}

export function getPostNrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nrcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nrcer.certificate.post>[0]
      options?: Parameters<typeof client.nrcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nrcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.nrcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nrcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nrcer.certificate.post>[0]
            options?: Parameters<typeof client.nrcer.certificate.post>[1]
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
    const mutationDefaults = getPostNrcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNtcerCertificateMutationKey() {
  return ['ntcer', '/ntcer/certificate', 'POST'] as const
}

export function getPostNtcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntcer.certificate.post>[0]
      options?: Parameters<typeof client.ntcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNtcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ntcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ntcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ntcer.certificate.post>[0]
            options?: Parameters<typeof client.ntcer.certificate.post>[1]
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
    const mutationDefaults = getPostNtcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOscerCertificateMutationKey() {
  return ['oscer', '/oscer/certificate', 'POST'] as const
}

export function getPostOscerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oscer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oscer.certificate.post>[0]
      options?: Parameters<typeof client.oscer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOscerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oscer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOscerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.oscer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oscer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oscer.certificate.post>[0]
            options?: Parameters<typeof client.oscer.certificate.post>[1]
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
    const mutationDefaults = getPostOscerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPncerCertificateMutationKey() {
  return ['pncer', '/pncer/certificate', 'POST'] as const
}

export function getPostPncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pncer.certificate.post>[0]
      options?: Parameters<typeof client.pncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.pncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pncer.certificate.post>[0]
            options?: Parameters<typeof client.pncer.certificate.post>[1]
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
    const mutationDefaults = getPostPncerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostRlcerCertificateMutationKey() {
  return ['rlcer', '/rlcer/certificate', 'POST'] as const
}

export function getPostRlcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rlcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rlcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rlcer.certificate.post>[0]
      options?: Parameters<typeof client.rlcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRlcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rlcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRlcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rlcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rlcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rlcer.certificate.post>[0]
            options?: Parameters<typeof client.rlcer.certificate.post>[1]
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
    const mutationDefaults = getPostRlcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostSlcerCertificateMutationKey() {
  return ['slcer', '/slcer/certificate', 'POST'] as const
}

export function getPostSlcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.slcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.slcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.slcer.certificate.post>[0]
      options?: Parameters<typeof client.slcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSlcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSlcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.slcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.slcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.slcer.certificate.post>[0]
            options?: Parameters<typeof client.slcer.certificate.post>[1]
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
    const mutationDefaults = getPostSlcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVlcerCertificateMutationKey() {
  return ['vlcer', '/vlcer/certificate', 'POST'] as const
}

export function getPostVlcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vlcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vlcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vlcer.certificate.post>[0]
      options?: Parameters<typeof client.vlcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVlcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vlcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVlcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vlcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.vlcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.vlcer.certificate.post>[0]
            options?: Parameters<typeof client.vlcer.certificate.post>[1]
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
    const mutationDefaults = getPostVlcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWwcerCertificateMutationKey() {
  return ['wwcer', '/wwcer/certificate', 'POST'] as const
}

export function getPostWwcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wwcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wwcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wwcer.certificate.post>[0]
      options?: Parameters<typeof client.wwcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWwcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wwcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWwcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.wwcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wwcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wwcer.certificate.post>[0]
            options?: Parameters<typeof client.wwcer.certificate.post>[1]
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
    const mutationDefaults = getPostWwcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
