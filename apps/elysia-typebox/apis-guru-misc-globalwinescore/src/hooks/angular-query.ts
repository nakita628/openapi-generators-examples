import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGlobalwinescoresKey() {
  return ['globalwinescores'] as const
}

export function getGlobalwinescoresIndexQueryKey(
  options?: Parameters<typeof client.globalwinescores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalwinescores', '/globalwinescores/', keyArgs] as const
}

export function getGlobalwinescoresIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.get>>['error'], null>,
>(options?: Parameters<typeof client.globalwinescores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalwinescoresIndexQueryKey>
  >({
    queryKey: getGlobalwinescoresIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.globalwinescores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalwinescoresIndex<
  TData = Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalwinescoresIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGlobalwinescoresIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGlobalwinescoresLatestIndexQueryKey(
  options?: Parameters<typeof client.globalwinescores.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalwinescores', '/globalwinescores/latest/', keyArgs] as const
}

export function getGlobalwinescoresLatestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.globalwinescores.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalwinescoresLatestIndexQueryKey>
  >({
    queryKey: getGlobalwinescoresLatestIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.globalwinescores.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalwinescoresLatestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalwinescoresLatestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.latest.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGlobalwinescoresLatestIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
