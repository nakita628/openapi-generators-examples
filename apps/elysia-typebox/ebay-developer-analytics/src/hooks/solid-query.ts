import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rate_limit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRateLimitIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_limit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUserRateLimitIndex<
  TData = Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_rate_limit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user_rate_limit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserRateLimitIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_rate_limit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserRateLimitIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
