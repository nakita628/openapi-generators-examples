import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAlimwKey() {
  return ['alimw'] as const
}

export function getAlsblKey() {
  return ['alsbl'] as const
}

export function getAlsfcKey() {
  return ['alsfc'] as const
}

export function getApptuKey() {
  return ['apptu'] as const
}

export function getClcerKey() {
  return ['clcer'] as const
}

export function getNooclKey() {
  return ['noocl'] as const
}

export function getSrcerKey() {
  return ['srcer'] as const
}

export function getPostAlimwCertificateMutationKey() {
  return ['alimw', '/alimw/certificate', 'POST'] as const
}

export function getPostAlimwCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alimw.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alimw.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alimw.certificate.post>[0]
      options?: Parameters<typeof client.alimw.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlimwCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alimw.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAlimwCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alimw.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alimw.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alimw.certificate.post>[0]
          options?: Parameters<typeof client.alimw.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAlimwCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAlsblCertificateMutationKey() {
  return ['alsbl', '/alsbl/certificate', 'POST'] as const
}

export function getPostAlsblCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alsbl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alsbl.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alsbl.certificate.post>[0]
      options?: Parameters<typeof client.alsbl.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlsblCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alsbl.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAlsblCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alsbl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alsbl.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alsbl.certificate.post>[0]
          options?: Parameters<typeof client.alsbl.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAlsblCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAlsfcCertificateMutationKey() {
  return ['alsfc', '/alsfc/certificate', 'POST'] as const
}

export function getPostAlsfcCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alsfc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alsfc.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alsfc.certificate.post>[0]
      options?: Parameters<typeof client.alsfc.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlsfcCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alsfc.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAlsfcCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.alsfc.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alsfc.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alsfc.certificate.post>[0]
          options?: Parameters<typeof client.alsfc.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAlsfcCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApptuCertificateMutationKey() {
  return ['apptu', '/apptu/certificate', 'POST'] as const
}

export function getPostApptuCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apptu.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apptu.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apptu.certificate.post>[0]
      options?: Parameters<typeof client.apptu.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApptuCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apptu.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApptuCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.apptu.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.apptu.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.apptu.certificate.post>[0]
          options?: Parameters<typeof client.apptu.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApptuCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostClcerCertificateMutationKey() {
  return ['clcer', '/clcer/certificate', 'POST'] as const
}

export function getPostClcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clcer.certificate.post>[0]
      options?: Parameters<typeof client.clcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.clcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clcer.certificate.post>[0]
          options?: Parameters<typeof client.clcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNooclCertificateMutationKey() {
  return ['noocl', '/noocl/certificate', 'POST'] as const
}

export function getPostNooclCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.noocl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.noocl.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.noocl.certificate.post>[0]
      options?: Parameters<typeof client.noocl.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNooclCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.noocl.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNooclCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.noocl.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.noocl.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.noocl.certificate.post>[0]
          options?: Parameters<typeof client.noocl.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNooclCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSrcerCertificateMutationKey() {
  return ['srcer', '/srcer/certificate', 'POST'] as const
}

export function getPostSrcerCertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.srcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.srcer.certificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.srcer.certificate.post>[0]
      options?: Parameters<typeof client.srcer.certificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSrcerCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.srcer.certificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSrcerCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.srcer.certificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.srcer.certificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.srcer.certificate.post>[0]
          options?: Parameters<typeof client.srcer.certificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSrcerCertificateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
