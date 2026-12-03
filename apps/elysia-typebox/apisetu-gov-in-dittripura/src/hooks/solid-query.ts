import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getChcerKey() {
  return ['chcer'] as const
}

export function getDncerKey() {
  return ['dncer'] as const
}

export function getDpcerKey() {
  return ['dpcer'] as const
}

export function getFslcsKey() {
  return ['fslcs'] as const
}

export function getGrredKey() {
  return ['grred'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getIsoalKey() {
  return ['isoal'] as const
}

export function getLvcerKey() {
  return ['lvcer'] as const
}

export function getMalcsKey() {
  return ['malcs'] as const
}

export function getMpkbyKey() {
  return ['mpkby'] as const
}

export function getObcerKey() {
  return ['obcer'] as const
}

export function getRitinKey() {
  return ['ritin'] as const
}

export function getRmcerKey() {
  return ['rmcer'] as const
}

export function getRscerKey() {
  return ['rscer'] as const
}

export function getShcerKey() {
  return ['shcer'] as const
}

export function getSmcerKey() {
  return ['smcer'] as const
}

export function getSslcsKey() {
  return ['sslcs'] as const
}

export function getVrwmiKey() {
  return ['vrwmi'] as const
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

export function getPostDncerCertificateMutationKey() {
  return ['dncer', '/dncer/certificate', 'POST'] as const
}

export function getPostDncerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dncer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dncer.certificate.post>[0]
      options?: Parameters<typeof client.dncer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDncerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dncer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDncerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.dncer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dncer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dncer.certificate.post>[0]
            options?: Parameters<typeof client.dncer.certificate.post>[1]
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
    const mutationDefaults = getPostDncerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostFslcsCertificateMutationKey() {
  return ['fslcs', '/fslcs/certificate', 'POST'] as const
}

export function getPostFslcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fslcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fslcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fslcs.certificate.post>[0]
      options?: Parameters<typeof client.fslcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFslcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fslcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFslcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.fslcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fslcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fslcs.certificate.post>[0]
            options?: Parameters<typeof client.fslcs.certificate.post>[1]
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
    const mutationDefaults = getPostFslcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrredCertificateMutationKey() {
  return ['grred', '/grred/certificate', 'POST'] as const
}

export function getPostGrredCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grred.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grred.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grred.certificate.post>[0]
      options?: Parameters<typeof client.grred.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrredCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grred.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrredCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.grred.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grred.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grred.certificate.post>[0]
            options?: Parameters<typeof client.grred.certificate.post>[1]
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
    const mutationDefaults = getPostGrredCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostIsoalCertificateMutationKey() {
  return ['isoal', '/isoal/certificate', 'POST'] as const
}

export function getPostIsoalCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.isoal.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.isoal.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.isoal.certificate.post>[0]
      options?: Parameters<typeof client.isoal.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIsoalCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.isoal.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIsoalCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.isoal.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.isoal.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.isoal.certificate.post>[0]
            options?: Parameters<typeof client.isoal.certificate.post>[1]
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
    const mutationDefaults = getPostIsoalCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLvcerCertificateMutationKey() {
  return ['lvcer', '/lvcer/certificate', 'POST'] as const
}

export function getPostLvcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lvcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lvcer.certificate.post>[0]
      options?: Parameters<typeof client.lvcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLvcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lvcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLvcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lvcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lvcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lvcer.certificate.post>[0]
            options?: Parameters<typeof client.lvcer.certificate.post>[1]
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
    const mutationDefaults = getPostLvcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostMpkbyCertificateMutationKey() {
  return ['mpkby', '/mpkby/certificate', 'POST'] as const
}

export function getPostMpkbyCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mpkby.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mpkby.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mpkby.certificate.post>[0]
      options?: Parameters<typeof client.mpkby.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMpkbyCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mpkby.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMpkbyCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.mpkby.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mpkby.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mpkby.certificate.post>[0]
            options?: Parameters<typeof client.mpkby.certificate.post>[1]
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
    const mutationDefaults = getPostMpkbyCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostRitinCertificateMutationKey() {
  return ['ritin', '/ritin/certificate', 'POST'] as const
}

export function getPostRitinCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ritin.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ritin.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ritin.certificate.post>[0]
      options?: Parameters<typeof client.ritin.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRitinCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ritin.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRitinCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ritin.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ritin.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ritin.certificate.post>[0]
            options?: Parameters<typeof client.ritin.certificate.post>[1]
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
    const mutationDefaults = getPostRitinCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostSmcerCertificateMutationKey() {
  return ['smcer', '/smcer/certificate', 'POST'] as const
}

export function getPostSmcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smcer.certificate.post>[0]
      options?: Parameters<typeof client.smcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSmcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.smcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.smcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.smcer.certificate.post>[0]
            options?: Parameters<typeof client.smcer.certificate.post>[1]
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
    const mutationDefaults = getPostSmcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSslcsCertificateMutationKey() {
  return ['sslcs', '/sslcs/certificate', 'POST'] as const
}

export function getPostSslcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sslcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sslcs.certificate.post>[0]
      options?: Parameters<typeof client.sslcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSslcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sslcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSslcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sslcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sslcs.certificate.post>[0]
            options?: Parameters<typeof client.sslcs.certificate.post>[1]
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
    const mutationDefaults = getPostSslcsCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVrwmiCertificateMutationKey() {
  return ['vrwmi', '/vrwmi/certificate', 'POST'] as const
}

export function getPostVrwmiCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vrwmi.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vrwmi.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vrwmi.certificate.post>[0]
      options?: Parameters<typeof client.vrwmi.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVrwmiCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrwmi.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVrwmiCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.vrwmi.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.vrwmi.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.vrwmi.certificate.post>[0]
            options?: Parameters<typeof client.vrwmi.certificate.post>[1]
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
    const mutationDefaults = getPostVrwmiCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
