import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getProxyKey() {
  return ['proxy'] as const
}

export function getProxyQueryKey() {
  return ['proxy', '/proxy'] as const
}

export function getProxyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(options: Parameters<typeof client.proxy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProxyQueryKey>
  >({
    queryKey: getProxyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.proxy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProxy<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProxyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.proxy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProxyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutProxyMutationKey() {
  return ['proxy', '/proxy', 'PUT'] as const
}

export function getPutProxyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.proxy.put>[0]
      options: Parameters<typeof client.proxy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.proxy.put>[0]
            options: Parameters<typeof client.proxy.put>[1]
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
    const mutationDefaults = getPutProxyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProxyMutationKey() {
  return ['proxy', '/proxy', 'POST'] as const
}

export function getPostProxyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.proxy.post>[0]
      options: Parameters<typeof client.proxy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.proxy.post>[0]
            options: Parameters<typeof client.proxy.post>[1]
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
    const mutationDefaults = getPostProxyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProxyMutationKey() {
  return ['proxy', '/proxy', 'DELETE'] as const
}

export function getDeleteProxyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.proxy.delete>[0]
      options: Parameters<typeof client.proxy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.proxy.delete>[0]
            options: Parameters<typeof client.proxy.delete>[1]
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
    const mutationDefaults = getDeleteProxyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsProxyMutationKey() {
  return ['proxy', '/proxy', 'OPTIONS'] as const
}

export function getOptionsProxyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.options>>, { error: null }>['data'],
    TError,
    { options: Parameters<typeof client.proxy.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsProxyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.proxy.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.options>>, { error: null }>['data'],
          TError,
          { options: Parameters<typeof client.proxy.options>[0] },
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
    const mutationDefaults = getOptionsProxyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchProxyMutationKey() {
  return ['proxy', '/proxy', 'PATCH'] as const
}

export function getPatchProxyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.proxy.patch>[0]
      options: Parameters<typeof client.proxy.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.proxy.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.proxy.patch>[0]
            options: Parameters<typeof client.proxy.patch>[1]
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
    const mutationDefaults = getPatchProxyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
