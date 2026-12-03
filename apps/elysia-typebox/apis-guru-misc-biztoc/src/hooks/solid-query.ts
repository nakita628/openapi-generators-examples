import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAiNews<
  TData = Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.news.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAiNewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.news.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiNewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
