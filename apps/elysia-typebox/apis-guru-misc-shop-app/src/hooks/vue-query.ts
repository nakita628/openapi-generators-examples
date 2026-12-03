import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getOpenaiKey() {
  return ['openai'] as const
}

export function getOpenaiDetailsQueryKey(options: Parameters<typeof client.openai.details.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['openai', '/openai/details', keyArgs] as const
}

export function getOpenaiDetailsQueryOptions(
  options: Parameters<typeof client.openai.details.get>[0],
) {
  return {
    queryKey: getOpenaiDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.openai.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenaiDetails<
  TData = Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
          ReturnType<typeof getOpenaiDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.openai.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenaiDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.openai.details.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOpenaiSearchQueryKey(options?: Parameters<typeof client.openai.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['openai', '/openai/search', keyArgs] as const
}

export function getOpenaiSearchQueryOptions(
  options?: Parameters<typeof client.openai.search.get>[0],
) {
  return {
    queryKey: getOpenaiSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.openai.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenaiSearch<
  TData = Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
          ReturnType<typeof getOpenaiSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openai.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenaiSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.openai.search.get({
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
