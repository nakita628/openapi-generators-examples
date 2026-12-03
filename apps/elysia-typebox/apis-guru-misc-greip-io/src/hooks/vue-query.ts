import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getBulkLookupQueryOptions(options: Parameters<typeof client.BulkLookup.get>[0]) {
  return {
    queryKey: getBulkLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BulkLookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkLookup<
  TData = Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BulkLookup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BulkLookup.get>>, { error: null }>['data'],
          ReturnType<typeof getBulkLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BulkLookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BulkLookup.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCountryQueryKey(options: Parameters<typeof client.Country.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Country', '/Country', keyArgs] as const
}

export function getCountryQueryOptions(options: Parameters<typeof client.Country.get>[0]) {
  return {
    queryKey: getCountryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Country.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountry<
  TData = Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Country.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Country.get>>, { error: null }>['data'],
          ReturnType<typeof getCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Country.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Country.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGeoIPQueryKey(options: Parameters<typeof client.GeoIP.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GeoIP', '/GeoIP', keyArgs] as const
}

export function getGeoIPQueryOptions(options: Parameters<typeof client.GeoIP.get>[0]) {
  return {
    queryKey: getGeoIPQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GeoIP.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeoIP<
  TData = Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GeoIP.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.GeoIP.get>>, { error: null }>['data'],
          ReturnType<typeof getGeoIPQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.GeoIP.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeoIPQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GeoIP.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIPLookupQueryKey(options: Parameters<typeof client.IPLookup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['IPLookup', '/IPLookup', keyArgs] as const
}

export function getIPLookupQueryOptions(options: Parameters<typeof client.IPLookup.get>[0]) {
  return {
    queryKey: getIPLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.IPLookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIPLookup<
  TData = Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.IPLookup.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.IPLookup.get>>, { error: null }>['data'],
          ReturnType<typeof getIPLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.IPLookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIPLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.IPLookup.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBadWordsQueryKey(options: Parameters<typeof client.badWords.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badWords', '/badWords', keyArgs] as const
}

export function getBadWordsQueryOptions(options: Parameters<typeof client.badWords.get>[0]) {
  return {
    queryKey: getBadWordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badWords.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBadWords<
  TData = Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badWords.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.badWords.get>>, { error: null }>['data'],
          ReturnType<typeof getBadWordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badWords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadWordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badWords.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
