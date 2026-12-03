import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createOpenaiDetails<
  TData = Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.details.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.openai.details.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOpenaiDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.openai.details.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOpenaiDetailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOpenaiSearch<
  TData = Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openai.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.openai.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOpenaiSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openai.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenaiSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
