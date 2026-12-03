import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAiKey() {
  return ['ai'] as const
}

export function getAiNewsQueryKey(options?: Parameters<typeof client.ai.news.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/news', keyArgs] as const
}

export function getAiNewsQueryOptions(options?: Parameters<typeof client.ai.news.get>[0]) {
  return {
    queryKey: getAiNewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAiNews<
  TData = Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ai.news.get>>, { error: null }>['data'],
          ReturnType<typeof getAiNewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAiNewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai.news.get({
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
