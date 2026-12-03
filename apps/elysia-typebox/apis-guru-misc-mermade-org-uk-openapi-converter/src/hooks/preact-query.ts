import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useBadge<
  TData = Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badge.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadge<
  TData = Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badge.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.convert.post>[0]
          options?: Parameters<typeof client.convert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.validate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.validate.post>[0]
          options?: Parameters<typeof client.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
