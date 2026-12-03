import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getExampleKey() {
  return ['example'] as const
}

export function getExamplesKey() {
  return ['examples'] as const
}

export function getExampleQueryKey() {
  return ['example', '/example'] as const
}

export function getExampleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.example.get>>['error'], null>,
>(options?: Parameters<typeof client.example.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExampleQueryKey>
  >({
    queryKey: getExampleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.example.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExample<
  TData = Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.example.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.example.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExampleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExample<
  TData = Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.example.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.example.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExampleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExamplesQueryKey() {
  return ['examples', '/examples'] as const
}

export function getExamplesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.examples.get>>['error'], null>,
>(options?: Parameters<typeof client.examples.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExamplesQueryKey>
  >({
    queryKey: getExamplesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExamples<
  TData = Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExamples<
  TData = Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
