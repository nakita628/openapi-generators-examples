import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getDataIpGeolocationFullQueryKey(
  options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ip-geolocation-full', keyArgs] as const
}

export function getDataIpGeolocationFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataIpGeolocationFullQueryKey>
  >({
    queryKey: getDataIpGeolocationFullQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data['ip-geolocation-full'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataIpGeolocationFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIpGeolocationFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataIpGeolocationFullQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataIpGeolocationFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIpGeolocationFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataIpGeolocationFullQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataIpGeolocationWithConfidenceQueryKey(
  options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ip-geolocation-with-confidence', keyArgs] as const
}

export function getDataIpGeolocationWithConfidenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataIpGeolocationWithConfidenceQueryKey>
  >({
    queryKey: getDataIpGeolocationWithConfidenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data['ip-geolocation-with-confidence'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataIpGeolocationWithConfidence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIpGeolocationWithConfidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataIpGeolocationWithConfidenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataIpGeolocationWithConfidence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataIpGeolocationWithConfidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataIpGeolocationWithConfidenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
