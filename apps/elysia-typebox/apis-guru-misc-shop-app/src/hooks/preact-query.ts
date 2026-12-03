import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getOpenaiKey() {
  return ['openai'] as const
}

export function getOpenaiDetailsQueryKey(options: Parameters<typeof client.openai.details.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['openai', '/openai/details', keyArgs] as const
}

export function getOpenaiDetailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.details.get>>['error'], null>,
>(options: Parameters<typeof client.openai.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenaiDetailsQueryKey>
  >({
    queryKey: getOpenaiDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openai.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenaiDetails<
  TData = Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenaiDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.openai.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOpenaiDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenaiDetails<
  TData = Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenaiDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.openai.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOpenaiDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOpenaiSearchQueryKey(options?: Parameters<typeof client.openai.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['openai', '/openai/search', keyArgs] as const
}

export function getOpenaiSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.search.get>>['error'], null>,
>(options?: Parameters<typeof client.openai.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenaiSearchQueryKey>
  >({
    queryKey: getOpenaiSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openai.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenaiSearch<
  TData = Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenaiSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openai.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenaiSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenaiSearch<
  TData = Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenaiSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openai.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenaiSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
