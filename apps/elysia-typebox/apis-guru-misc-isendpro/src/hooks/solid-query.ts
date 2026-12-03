import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCampagneKey() {
  return ['campagne'] as const
}

export function getComptageKey() {
  return ['comptage'] as const
}

export function getCreditKey() {
  return ['credit'] as const
}

export function getDellistenoireKey() {
  return ['dellistenoire'] as const
}

export function getGetlistenoireKey() {
  return ['getlistenoire'] as const
}

export function getHlrKey() {
  return ['hlr'] as const
}

export function getRepertoireKey() {
  return ['repertoire'] as const
}

export function getSetlistenoireKey() {
  return ['setlistenoire'] as const
}

export function getShortlinkKey() {
  return ['shortlink'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getSmsmultiKey() {
  return ['smsmulti'] as const
}

export function getSubaccountKey() {
  return ['subaccount'] as const
}

export function getCampagneQueryKey(options: Parameters<typeof client.campagne.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campagne', '/campagne', keyArgs] as const
}

export function getCampagneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campagne.get>>['error'], null>,
>(options: Parameters<typeof client.campagne.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampagneQueryKey>
  >({
    queryKey: getCampagneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campagne.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCampagne<
  TData = Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campagne.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCampagneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.campagne.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCampagneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostComptageMutationKey() {
  return ['comptage', '/comptage', 'POST'] as const
}

export function getPostComptageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comptage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comptage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comptage.post>[0]
      options?: Parameters<typeof client.comptage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostComptageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comptage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostComptage<
  TError = Exclude<Awaited<ReturnType<typeof client.comptage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comptage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comptage.post>[0]
            options?: Parameters<typeof client.comptage.post>[1]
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
    const mutationDefaults = getPostComptageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreditQueryKey(options: Parameters<typeof client.credit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credit', '/credit', keyArgs] as const
}

export function getCreditQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit.get>>['error'], null>,
>(options: Parameters<typeof client.credit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreditQueryKey>
  >({
    queryKey: getCreditQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCredit<
  TData = Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credit.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreditQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.credit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCreditQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDellistenoireMutationKey() {
  return ['dellistenoire', '/dellistenoire', 'POST'] as const
}

export function getPostDellistenoireMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dellistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dellistenoire.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dellistenoire.post>[0]
      options: Parameters<typeof client.dellistenoire.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDellistenoireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dellistenoire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDellistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.dellistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dellistenoire.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.dellistenoire.post>[0]
            options: Parameters<typeof client.dellistenoire.post>[1]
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
    const mutationDefaults = getPostDellistenoireMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetlistenoireMutationKey() {
  return ['getlistenoire', '/getlistenoire', 'POST'] as const
}

export function getPostGetlistenoireMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getlistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getlistenoire.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getlistenoire.post>[0]
      options: Parameters<typeof client.getlistenoire.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetlistenoireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getlistenoire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetlistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.getlistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getlistenoire.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getlistenoire.post>[0]
            options: Parameters<typeof client.getlistenoire.post>[1]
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
    const mutationDefaults = getPostGetlistenoireMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostHlrMutationKey() {
  return ['hlr', '/hlr', 'POST'] as const
}

export function getPostHlrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hlr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hlr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hlr.post>[0]
      options?: Parameters<typeof client.hlr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHlrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hlr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHlr<
  TError = Exclude<Awaited<ReturnType<typeof client.hlr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hlr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hlr.post>[0]
            options?: Parameters<typeof client.hlr.post>[1]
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
    const mutationDefaults = getPostHlrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRepertoireMutationKey() {
  return ['repertoire', '/repertoire', 'PUT'] as const
}

export function getPutRepertoireMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.repertoire.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.repertoire.put>[0]
      options?: Parameters<typeof client.repertoire.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepertoireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repertoire.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRepertoire<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.repertoire.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.repertoire.put>[0]
            options?: Parameters<typeof client.repertoire.put>[1]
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
    const mutationDefaults = getPutRepertoireMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRepertoireMutationKey() {
  return ['repertoire', '/repertoire', 'POST'] as const
}

export function getPostRepertoireMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.repertoire.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.repertoire.post>[0]
      options?: Parameters<typeof client.repertoire.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepertoireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repertoire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRepertoire<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.repertoire.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.repertoire.post>[0]
            options?: Parameters<typeof client.repertoire.post>[1]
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
    const mutationDefaults = getPostRepertoireMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetlistenoireMutationKey() {
  return ['setlistenoire', '/setlistenoire', 'POST'] as const
}

export function getPostSetlistenoireMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setlistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setlistenoire.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.setlistenoire.post>[0]
      options: Parameters<typeof client.setlistenoire.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetlistenoireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setlistenoire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetlistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.setlistenoire.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setlistenoire.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.setlistenoire.post>[0]
            options: Parameters<typeof client.setlistenoire.post>[1]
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
    const mutationDefaults = getPostSetlistenoireMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostShortlinkMutationKey() {
  return ['shortlink', '/shortlink', 'POST'] as const
}

export function getPostShortlinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shortlink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shortlink.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shortlink.post>[0]
      options?: Parameters<typeof client.shortlink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShortlinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shortlink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShortlink<
  TError = Exclude<Awaited<ReturnType<typeof client.shortlink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shortlink.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shortlink.post>[0]
            options?: Parameters<typeof client.shortlink.post>[1]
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
    const mutationDefaults = getPostShortlinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSmsMutationKey() {
  return ['sms', '/sms', 'POST'] as const
}

export function getPostSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.post>[0]
      options?: Parameters<typeof client.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSms<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.post>[0]
            options?: Parameters<typeof client.sms.post>[1]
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
    const mutationDefaults = getPostSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSmsmultiMutationKey() {
  return ['smsmulti', '/smsmulti', 'POST'] as const
}

export function getPostSmsmultiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smsmulti.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smsmulti.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smsmulti.post>[0]
      options?: Parameters<typeof client.smsmulti.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsmultiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsmulti.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSmsmulti<
  TError = Exclude<Awaited<ReturnType<typeof client.smsmulti.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.smsmulti.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.smsmulti.post>[0]
            options?: Parameters<typeof client.smsmulti.post>[1]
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
    const mutationDefaults = getPostSmsmultiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSubaccountMutationKey() {
  return ['subaccount', '/subaccount', 'PUT'] as const
}

export function getPutSubaccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccount.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccount.put>[0]
      options?: Parameters<typeof client.subaccount.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubaccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccount.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subaccount.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subaccount.put>[0]
            options?: Parameters<typeof client.subaccount.put>[1]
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
    const mutationDefaults = getPutSubaccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountMutationKey() {
  return ['subaccount', '/subaccount', 'POST'] as const
}

export function getPostSubaccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccount.post>[0]
      options?: Parameters<typeof client.subaccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subaccount.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subaccount.post>[0]
            options?: Parameters<typeof client.subaccount.post>[1]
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
    const mutationDefaults = getPostSubaccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
