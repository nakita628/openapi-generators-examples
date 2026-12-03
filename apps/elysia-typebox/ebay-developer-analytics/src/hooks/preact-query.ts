import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getRateLimitIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limit.get>>['error'], null>,
>(options?: Parameters<typeof client.rate_limit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRateLimitIndexQueryKey>
  >({
    queryKey: getRateLimitIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rate_limit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRateLimitIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRateLimitIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserRateLimitIndexQueryKey(
  options?: Parameters<typeof client.user_rate_limit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_rate_limit', '/user_rate_limit/', keyArgs] as const
}

export function getUserRateLimitIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_rate_limit.get>>['error'], null>,
>(options?: Parameters<typeof client.user_rate_limit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserRateLimitIndexQueryKey>
  >({
    queryKey: getUserRateLimitIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_rate_limit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserRateLimitIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_rate_limit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserRateLimitIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_rate_limit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
