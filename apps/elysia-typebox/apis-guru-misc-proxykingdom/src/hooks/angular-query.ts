import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getProxyKey() {
  return ['proxy'] as const
}

export function getProxyQueryKey(options: Parameters<typeof client.proxy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proxy', '/proxy', keyArgs] as const
}

export function getProxyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(options: Parameters<typeof client.proxy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProxyQueryKey>
  >({
    queryKey: getProxyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.proxy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProxy<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProxyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.proxy.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProxyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
