import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTest2<
  TData = Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.test2.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTest2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTest2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
