import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useGlobalwinescoresIndex<
  TData = Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalwinescoresIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGlobalwinescoresIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGlobalwinescoresIndex<
  TData = Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalwinescoresIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGlobalwinescoresIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGlobalwinescoresLatestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGlobalwinescoresLatestIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGlobalwinescoresLatestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGlobalwinescoresLatestIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
