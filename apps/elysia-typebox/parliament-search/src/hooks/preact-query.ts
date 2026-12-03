import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDescriptionKey() {
  return ['description'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getDescriptionQueryKey() {
  return ['description', '/description'] as const
}

export function getDescriptionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.description.get>>['error'], null>,
>(options?: Parameters<typeof client.description.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDescriptionQueryKey>
  >({
    queryKey: getDescriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.description.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDescription<
  TData = Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.description.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.description.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDescription<
  TData = Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.description.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.description.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.description.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQueryQueryKey(options: Parameters<typeof client.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query', keyArgs] as const
}

export function getQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(options: Parameters<typeof client.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryQueryKey>
  >({
    queryKey: getQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuery<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuery<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
