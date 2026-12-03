import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV2QueryKey() {
  return ['v2', '/v2'] as const
}

export function getV2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2QueryKey>
  >({
    queryKey: getV2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV2<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2QueryOptions<TData, TError>(clientOptions), ...query }
  })
}
