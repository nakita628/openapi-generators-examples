import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function getApiPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.api.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPluginsQueryKey>
  >({
    queryKey: getApiPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.plugins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPluginsQueryKey() {
  return ['plugins', '/plugins'] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
