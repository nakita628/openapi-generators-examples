import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBulkLookupKey() {
  return ['BulkLookup'] as const
}

export function getCountryKey() {
  return ['Country'] as const
}

export function getGeoIPKey() {
  return ['GeoIP'] as const
}

export function getIPLookupKey() {
  return ['IPLookup'] as const
}

export function getBadWordsKey() {
  return ['badWords'] as const
}

export function getBulkLookupQueryKey(options: Parameters<typeof client.BulkLookup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BulkLookup', '/BulkLookup', keyArgs] as const
}

export function getBulkLookupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BulkLookup.get>>['error'], null>,
>(options: Parameters<typeof client.BulkLookup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBulkLookupQueryKey>
  >({
    queryKey: getBulkLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BulkLookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBulkLookup<
  TData = Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BulkLookup.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBulkLookupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BulkLookup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBulkLookupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCountryQueryKey(options: Parameters<typeof client.Country.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Country', '/Country', keyArgs] as const
}

export function getCountryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Country.get>>['error'], null>,
>(options: Parameters<typeof client.Country.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountryQueryKey>
  >({
    queryKey: getCountryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Country.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountry<
  TData = Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Country.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Country.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCountryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGeoIPQueryKey(options: Parameters<typeof client.GeoIP.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GeoIP', '/GeoIP', keyArgs] as const
}

export function getGeoIPQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GeoIP.get>>['error'], null>,
>(options: Parameters<typeof client.GeoIP.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGeoIPQueryKey>
  >({
    queryKey: getGeoIPQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GeoIP.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGeoIP<
  TData = Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GeoIP.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGeoIPQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.GeoIP.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGeoIPQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIPLookupQueryKey(options: Parameters<typeof client.IPLookup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['IPLookup', '/IPLookup', keyArgs] as const
}

export function getIPLookupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.IPLookup.get>>['error'], null>,
>(options: Parameters<typeof client.IPLookup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIPLookupQueryKey>
  >({
    queryKey: getIPLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.IPLookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIPLookup<
  TData = Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.IPLookup.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIPLookupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.IPLookup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIPLookupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBadWordsQueryKey(options: Parameters<typeof client.badWords.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badWords', '/badWords', keyArgs] as const
}

export function getBadWordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badWords.get>>['error'], null>,
>(options: Parameters<typeof client.badWords.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadWordsQueryKey>
  >({
    queryKey: getBadWordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badWords.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBadWords<
  TData = Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badWords.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBadWordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badWords.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadWordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
