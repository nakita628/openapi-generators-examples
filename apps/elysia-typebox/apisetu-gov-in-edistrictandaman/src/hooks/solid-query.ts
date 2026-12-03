import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBrlcsKey() {
  return ['brlcs'] as const
}

export function getDpcerKey() {
  return ['dpcer'] as const
}

export function getFmcerKey() {
  return ['fmcer'] as const
}

export function getIncerKey() {
  return ['incer'] as const
}

export function getLccepKey() {
  return ['lccep'] as const
}

export function getNdcerKey() {
  return ['ndcer'] as const
}

export function getObcerKey() {
  return ['obcer'] as const
}

export function getRmcerKey() {
  return ['rmcer'] as const
}

export function getRscerKey() {
  return ['rscer'] as const
}

export function getRucerKey() {
  return ['rucer'] as const
}

export function getSicrdKey() {
  return ['sicrd'] as const
}

export function getVlcerKey() {
  return ['vlcer'] as const
}

export function getPostBrlcsCertificateMutationKey() {
  return ['brlcs', '/brlcs/certificate', 'POST'] as const
}

export function getPostBrlcsCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.brlcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.brlcs.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.brlcs.certificate.post>[0]
      options?: Parameters<typeof client.brlcs.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrlcsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.brlcs.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBrlcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.brlcs.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.brlcs.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.brlcs.certificate.post>[0]
            options?: Parameters<typeof client.brlcs.certificate.post>[1]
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
    const mutationDefaults = getPostBrlcsCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostLccepCertificateMutationKey() {
  return ['lccep', '/lccep/certificate', 'POST'] as const
}

export function getPostLccepCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lccep.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lccep.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lccep.certificate.post>[0]
      options?: Parameters<typeof client.lccep.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLccepCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lccep.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLccepCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.lccep.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lccep.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lccep.certificate.post>[0]
            options?: Parameters<typeof client.lccep.certificate.post>[1]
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
    const mutationDefaults = getPostLccepCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNdcerCertificateMutationKey() {
  return ['ndcer', '/ndcer/certificate', 'POST'] as const
}

export function getPostNdcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ndcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ndcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ndcer.certificate.post>[0]
      options?: Parameters<typeof client.ndcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNdcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ndcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNdcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.ndcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ndcer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ndcer.certificate.post>[0]
            options?: Parameters<typeof client.ndcer.certificate.post>[1]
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
    const mutationDefaults = getPostNdcerCertificateMutationOptions<TError, TOnMutateResult>()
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

export function getPostRucerCertificateMutationKey() {
  return ['rucer', '/rucer/certificate', 'POST'] as const
}

export function getPostRucerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rucer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rucer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rucer.certificate.post>[0]
      options?: Parameters<typeof client.rucer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRucerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rucer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRucerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.rucer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rucer.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rucer.certificate.post>[0]
            options?: Parameters<typeof client.rucer.certificate.post>[1]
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
    const mutationDefaults = getPostRucerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSicrdCertificateMutationKey() {
  return ['sicrd', '/sicrd/certificate', 'POST'] as const
}

export function getPostSicrdCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sicrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sicrd.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sicrd.certificate.post>[0]
      options?: Parameters<typeof client.sicrd.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSicrdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sicrd.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSicrdCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.sicrd.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sicrd.certificate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sicrd.certificate.post>[0]
            options?: Parameters<typeof client.sicrd.certificate.post>[1]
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
    const mutationDefaults = getPostSicrdCertificateMutationOptions<TError, TOnMutateResult>()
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
