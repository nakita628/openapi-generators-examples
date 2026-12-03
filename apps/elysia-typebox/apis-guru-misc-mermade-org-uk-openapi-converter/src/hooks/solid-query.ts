import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBadgeKey() {
  return ['badge'] as const
}

export function getConvertKey() {
  return ['convert'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getValidateKey() {
  return ['validate'] as const
}

export function getBadgeQueryKey(options: Parameters<typeof client.badge.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badge', '/badge', keyArgs] as const
}

export function getBadgeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badge.get>>['error'], null>,
>(options: Parameters<typeof client.badge.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgeQueryKey>
  >({
    queryKey: getBadgeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badge.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBadge<
  TData = Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badge.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBadgeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badge.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConvertQueryKey(options: Parameters<typeof client.convert.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['convert', '/convert', keyArgs] as const
}

export function getConvertQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(options: Parameters<typeof client.convert.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConvertQueryKey>
  >({
    queryKey: getConvertQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConvertQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConvertQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostConvertMutationKey() {
  return ['convert', '/convert', 'POST'] as const
}

export function getPostConvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.convert.post>[0]
      options?: Parameters<typeof client.convert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.convert.post>[0]
            options?: Parameters<typeof client.convert.post>[1]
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
    const mutationDefaults = getPostConvertMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getValidateQueryKey(options: Parameters<typeof client.validate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['validate', '/validate', keyArgs] as const
}

export function getValidateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(options: Parameters<typeof client.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getValidateQueryKey>
  >({
    queryKey: getValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getValidateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostValidateMutationKey() {
  return ['validate', '/validate', 'POST'] as const
}

export function getPostValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validate.post>[0]
      options?: Parameters<typeof client.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.validate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.validate.post>[0]
            options?: Parameters<typeof client.validate.post>[1]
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
    const mutationDefaults = getPostValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
