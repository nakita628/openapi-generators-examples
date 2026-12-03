import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getRateLimitKey() {
  return ['rate_limit'] as const
}

export function getUserRateLimitKey() {
  return ['user_rate_limit'] as const
}

export function getRateLimitIndexQueryKey(options?: Parameters<typeof client.rate_limit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_limit', '/rate_limit/', keyArgs] as const
}

export function getRateLimitIndexQueryOptions(
  options?: Parameters<typeof client.rate_limit.get>[0],
) {
  return {
    queryKey: getRateLimitIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rate_limit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
          ReturnType<typeof getRateLimitIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRateLimitIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rate_limit.get({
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

export function getUserRateLimitIndexQueryKey(
  options?: Parameters<typeof client.user_rate_limit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_rate_limit', '/user_rate_limit/', keyArgs] as const
}

export function getUserRateLimitIndexQueryOptions(
  options?: Parameters<typeof client.user_rate_limit.get>[0],
) {
  return {
    queryKey: getUserRateLimitIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_rate_limit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
          ReturnType<typeof getUserRateLimitIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserRateLimitIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_rate_limit.get({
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
