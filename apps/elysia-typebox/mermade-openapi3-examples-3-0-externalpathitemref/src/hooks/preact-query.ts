import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getTestKey() {
  return ['test'] as const
}

export function getTest2Key() {
  return ['test2'] as const
}

export function getTestQueryKey() {
  return ['test', '/test'] as const
}

export function getTestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(options?: Parameters<typeof client.test.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestQueryKey>
  >({
    queryKey: getTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTest2QueryKey() {
  return ['test2', '/test2'] as const
}

export function getTest2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test2.get>>['error'], null>,
>(options?: Parameters<typeof client.test2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTest2QueryKey>
  >({
    queryKey: getTest2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.test2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTest2<
  TData = Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTest2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTest2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTest2<
  TData = Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTest2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTest2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
