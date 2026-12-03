import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAiKey() {
  return ['ai'] as const
}

export function getAiNewsQueryKey(options?: Parameters<typeof client.ai.news.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/news', keyArgs] as const
}

export function getAiNewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.news.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.news.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiNewsQueryKey>
  >({
    queryKey: getAiNewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAiNews<
  TData = Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiNewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiNews<
  TData = Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiNewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
