import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getApiPluginsQueryKey() {
  return ['api', '/api/plugins'] as const
}

export function getApiPluginsQueryOptions(options?: Parameters<typeof client.api.plugins.get>[0]) {
  return {
    queryKey: getApiPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.plugins.get({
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

export function getPluginsQueryKey() {
  return ['plugins', '/plugins'] as const
}

export function getPluginsQueryOptions(options?: Parameters<typeof client.plugins.get>[0]) {
  return {
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.get({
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
