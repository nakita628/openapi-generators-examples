import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createDataIpGeolocationFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataIpGeolocationFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataIpGeolocationFullQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDataIpGeolocationWithConfidence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataIpGeolocationWithConfidenceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataIpGeolocationWithConfidenceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
