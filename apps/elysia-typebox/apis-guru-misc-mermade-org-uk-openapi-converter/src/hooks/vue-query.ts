import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getBadgeQueryOptions(options: Parameters<typeof client.badge.get>[0]) {
  return {
    queryKey: getBadgeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badge.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBadge<
  TData = Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badge.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.badge.get>>, { error: null }>['data'],
          ReturnType<typeof getBadgeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadgeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badge.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConvertQueryKey(options: Parameters<typeof client.convert.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['convert', '/convert', keyArgs] as const
}

export function getConvertQueryOptions(options: Parameters<typeof client.convert.get>[0]) {
  return {
    queryKey: getConvertQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConvert<
  TData = Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.convert.get>>, { error: null }>['data'],
          ReturnType<typeof getConvertQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConvertQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.convert.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.convert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.convert.post>[0]
            options?: Parameters<typeof client.convert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValidateQueryKey(options: Parameters<typeof client.validate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['validate', '/validate', keyArgs] as const
}

export function getValidateQueryOptions(options: Parameters<typeof client.validate.get>[0]) {
  return {
    queryKey: getValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
          ReturnType<typeof getValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.validate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.validate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.validate.post>[0]
            options?: Parameters<typeof client.validate.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
